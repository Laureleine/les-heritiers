import { render, screen, fireEvent, act, waitFor } from '@testing-library/react';

const { etat, profil } = vi.hoisted(() => ({ etat: { diceTheme: 'laiton', notifPrefs: {} }, profil: { badges: [] } }));
const { setDiceTheme, noel } = vi.hoisted(() => ({ setDiceTheme: vi.fn(), noel: { saison: false, actif: false, decorVisible: true, setDecorVisible: vi.fn(), trouver: vi.fn(), trouvees: [] } }));
vi.mock('../../hooks/useAccountSettings', () => ({ useAccountSettings: () => ({ state: etat, setters: { setDiceTheme }, computed: { myBadges: [] }, handlers: {} }) }));
vi.mock('../../context/UserContext', () => ({ useUserContext: () => ({ session: { user: { id: 'u1', email: 'x' } }, userProfile: { id: 'u1', profile: profil } }) }));
vi.mock('../../context/GameDataContext', () => ({ useGameDataContext: () => ({ gameData: { fairyData: {} } }) }));
vi.mock('../NoelContext', () => ({ useNoel: () => noel }));
vi.mock('../personnages', () => ({ chargerPersonnages: () => Promise.resolve([{ id: 'a', nom: 'Jeanne', portrait_masked_url: 'http://x/m.png' }]) }));

import AccountSettings from '../../components/AccountSettings';
import { COULEURS_DES } from '../../components/DiceRoller';
import { dessinerCarte } from '../carteVoeux';

const textes = [];
let mocks;
beforeEach(() => {
  textes.length = 0; profil.badges = []; noel.saison = false; noel.setDecorVisible.mockClear();
  global.Path2D = class {};
  const ctx = new Proxy({}, {
    get: (c, k) => c[k] ?? (k === 'measureText' ? (t) => ({ width: t.length * parseFloat(c.font?.match(/([\d.]+)px/)?.[1] || 10) * 0.6 })
      : k === 'fillText' ? (t) => textes.push({ t, font: c.font }) : () => ({ addColorStop() {} })),
    set: (c, k, v) => { c[k] = v; return true; },
  });
  mocks = [
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx),
    vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation((cb) => cb(new Blob(['png'], { type: 'image/png' }))),
    vi.spyOn(global, 'fetch').mockRejectedValue(new Error('CORS')),
  ];
  URL.createObjectURL = vi.fn(() => 'blob:carte'); URL.revokeObjectURL = vi.fn();
});
afterEach(() => mocks.forEach(m => m.mockRestore()));

it('dés Givre et Or : seulement avec le titre', async () => {
  const { unmount } = render(<AccountSettings />);
  expect(screen.queryByRole('option', { name: /Givre et Or/ })).toBeNull();
  unmount();
  profil.badges = ['minuit_1899'];
  await act(async () => { render(<AccountSettings />); });
  expect(screen.getByRole('option', { name: /Givre et Or/ })).toHaveValue('givre');
});
it('les couleurs du titre existent dans le CSS de l’appli', () => {
  // Tailwind ne produit que les classes écrites dans src/ : celles du titre viennent de la base
  const fs = require('fs'); const path = require('path');
  const sql = fs.readFileSync('supabase/migrations/20261225_noel_1899.sql', 'utf8');
  const classes = sql.match(/'(bg-[^']+)'/)[1].split(' ');
  const lire = (d) => fs.readdirSync(d, { withFileTypes: true }).filter(e => e.name !== '__tests__').map(e => (e.isDirectory() ? lire(path.join(d, e.name)) : /\.jsx?$/.test(e.name) ? fs.readFileSync(path.join(d, e.name), 'utf8') : '')).join(' ');
  const source = lire('src');
  classes.forEach(c => expect(source).toMatch(new RegExp(`["'\\s\`]${c}["'\\s\`]`)));
});
it('les couleurs des dés existants ne changent pas', () => {
  expect(COULEURS_DES).toMatchObject({ laiton: '#b45309', sang: '#dc2626', améthyste: '#7c3aed', ivoire: '#d4c5a9' });
  expect(COULEURS_DES.givre).toMatch(/^#/);
});
it('carte téléchargeable hors saison, pour un détenteur du titre', async () => {
  profil.badges = ['minuit_1899'];
  await act(async () => { render(<AccountSettings />); });
  const lien = await screen.findByRole('link', { name: /télécharger/i });
  await waitFor(() => expect(lien).toHaveAttribute('href', 'blob:carte'));
  expect(lien.getAttribute('download')).toBe('carte-de-noel-1899-jeanne.png');
});
it('case « Décor de Noël » : en saison seulement, effet immédiat', async () => {
  const { unmount } = render(<AccountSettings />);
  expect(screen.queryByRole('checkbox', { name: /décor de noël/i })).toBeNull();
  unmount();
  noel.saison = true;
  render(<AccountSettings />);
  fireEvent.click(screen.getByRole('checkbox', { name: /décor de noël/i }));
  expect(noel.setDecorVisible).toHaveBeenCalledWith(false);
});
it('portrait inaccessible : la carte sort quand même', async () => {
  const blob = await dessinerCarte({ nom: 'Jeanne', portraitMasque: 'http://x/m.png' });
  expect(blob.type).toBe('image/png');
});
it('un nom long reste entier et tient dans la largeur', async () => {
  const nom = 'Marie-Antoinette Éléonore de La Rochefoucauld-Montmorency';
  await dessinerCarte({ nom, portraitMasque: null });
  const lignes = textes.filter(({ t }) => t.length > 1 && nom.includes(t));
  expect(lignes.map(l => l.t).join(' ')).toBe(nom);
  lignes.forEach(({ t, font }) => expect(t.length * parseFloat(font.match(/([\d.]+)px/)[1]) * 0.6).toBeLessThanOrEqual(960));
});
it('la carte ne dit jamais le type de fée', async () => {
  await dessinerCarte({ nom: 'Jeanne', typeFee: 'Fouinard', portraitMasque: null });
  expect(textes.map(x => x.t).join(' ')).not.toContain('Fouinard');
});
