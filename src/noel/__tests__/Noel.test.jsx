import { render, screen, fireEvent, act, cleanup } from '@testing-library/react';

const { persos, requete } = vi.hoisted(() => ({ persos: { data: [], error: null }, requete: vi.fn() }));
vi.mock('../../config/db', () => ({ db: { from: (t) => ({ select: (c) => ({ eq: (k, v) => ({ order: () => { requete(t, c, k, v); return Promise.resolve(persos); } }) }) }) } }));
vi.mock('../../config/supabase', () => ({ supabase: { rpc: vi.fn(() => Promise.resolve({ data: {}, error: null })), from: () => ({ select: () => ({ eq: () => Promise.resolve({ data: [], error: null }) }) }) } }));
vi.mock('../../context/GameDataContext', () => ({ useGameDataContext: () => ({ gameData: { fairyData: { Fouinard: { isEnfoui: false } } } }) }));
const { panne } = vi.hoisted(() => ({ panne: { active: false } }));
vi.mock('../OuvertureNoel', () => ({
  default: ({ heros, scene, sansGivre, onFin }) => {
    if (panne.active) throw new Error('scène cassée');
    return <div data-testid="ouverture" data-scene={scene} data-sansgivre={String(sansGivre)}>{heros.nom}<button onClick={onFin}>Entrer</button></div>;
  },
}));

import Noel from '../Noel';
import { NoelProvider, useNoel } from '../NoelContext';

let noel;
const Sonde = () => { noel = useNoel(); return null; };
const monter = () => act(async () => {
  render(
    <NoelProvider userProfile={{ id: 'u1', profile: { username: 'Azghâl', badges: [] } }}>
      <p>L’appli</p><Sonde /><Noel userProfile={{ id: 'u1', profile: { username: 'Azghâl', badges: [] } }} />
    </NoelProvider>,
  );
});

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-25T12:00:00Z') });
  localStorage.clear(); sessionStorage.clear(); requete.mockClear(); panne.active = false;
  persos.data = [{ id: 'a', nom: 'Jeanne', type_fee: 'Fouinard' }, { id: 'b', nom: 'Émet', type_fee: 'Fouinard' }];
});
afterEach(() => vi.useRealTimers());

it('joue l’ouverture avec le personnage du joueur, puis laisse place au décor', async () => {
  await monter();
  expect(screen.getByTestId('ouverture')).toHaveTextContent('Jeanne');
  expect(requete.mock.calls[0]).toEqual(['characters', expect.not.stringContaining('*'), 'user_id', 'u1']);
  await act(async () => { fireEvent.click(screen.getByText('Entrer')); });
  expect(screen.queryByTestId('ouverture')).toBeNull();
  expect(document.querySelector('.noel-decor')).toHaveAttribute('aria-hidden', 'true');
});
it('déjà jouée dans la session : pas de deuxième ouverture, le décor reste', async () => {
  sessionStorage.setItem('noel_ouverture', JSON.stringify({ userId: 'u1', scene: 'nuit' }));
  await monter();
  expect(screen.queryByTestId('ouverture')).toBeNull();
  expect(noel.sceneCourante).toBe('nuit');
});
it('un autre compte dans le même onglet : elle se joue', async () => {
  sessionStorage.setItem('noel_ouverture', JSON.stringify({ userId: 'u2', scene: 'nuit' }));
  await monter();
  expect(screen.getByTestId('ouverture')).toBeInTheDocument();
});
it('à l’ouverture suivante : l’autre personnage, une autre scène', async () => {
  await monter();
  const premiere = screen.getByTestId('ouverture').dataset.scene;
  cleanup(); sessionStorage.clear();
  await monter();
  expect(screen.getByTestId('ouverture')).toHaveTextContent('Émet');
  expect(screen.getByTestId('ouverture').dataset.scene).not.toBe(premiere);
});
it('hors saison : rien', async () => {
  vi.setSystemTime(new Date('2027-02-01T12:00:00Z'));
  await monter();
  expect(screen.queryByTestId('ouverture')).toBeNull();
  expect(document.querySelector('.noel-decor')).toBeNull();
});
it('décor coupé : rien', async () => {
  localStorage.setItem('noel_decor', 'false');
  await monter();
  expect(screen.queryByTestId('ouverture')).toBeNull();
  expect(screen.queryByRole('button', { name: /horloge/i })).toBeNull();
});
it('aucun personnage, ou lecture en échec : le pseudo', async () => {
  persos.data = null; persos.error = { message: 'réseau' };
  await monter();
  expect(screen.getByTestId('ouverture')).toHaveTextContent('Azghâl');
});
it('une scène qui plante ne bloque pas l’appli', async () => {
  const silence = vi.spyOn(console, 'error').mockImplementation(() => {});
  panne.active = true;
  await monter();
  expect(screen.getByText('L’appli')).toBeInTheDocument();
  silence.mockRestore();
});
it('revoir une scène, avec ou sans givre', async () => {
  sessionStorage.setItem('noel_ouverture', JSON.stringify({ userId: 'u1', scene: 'nuit' }));
  await monter();
  await act(async () => { noel.revoirScene({ scene: 'fees', givre: false }); });
  expect(screen.getByTestId('ouverture')).toHaveAttribute('data-scene', 'fees');
  expect(screen.getByTestId('ouverture')).toHaveAttribute('data-sansgivre', 'true');
});
