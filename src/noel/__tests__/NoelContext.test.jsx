import { render, act, waitFor } from '@testing-library/react';

const { rpc, lignes, notifier } = vi.hoisted(() => ({ rpc: vi.fn(), lignes: { data: [], error: null }, notifier: vi.fn() }));
vi.mock('../../config/supabase', () => ({
  supabase: { rpc, from: vi.fn(() => ({ select: () => ({ eq: () => Promise.resolve(lignes) }) })) },
}));
vi.mock('../../utils/SystemeServices', () => ({ showInAppNotification: notifier }));

import { supabase } from '../../config/supabase';
import { NoelProvider, useNoel } from '../NoelContext';

let noel;
const Sonde = () => { noel = useNoel(); return null; };
const profil = (extra = {}) => ({ id: 'u1', profile: { badges: [], ...extra } });
const monter = async (userProfile = profil(), refresh = vi.fn()) => {
  await act(async () => { render(<NoelProvider userProfile={userProfile} refreshUserProfile={refresh}><Sonde /></NoelProvider>); });
  return refresh;
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-25T12:00:00Z') });
  localStorage.clear(); rpc.mockReset(); notifier.mockReset(); supabase.from.mockClear();
  lignes.data = []; noel = null;
  rpc.mockResolvedValue({ data: { heures: [], titre_gagne: false }, error: null });
});
afterEach(() => vi.useRealTimers());

it('une même heure touchée deux fois : un seul envoi', async () => {
  await monter();
  await act(async () => { noel.trouver(3); noel.trouver(3); });
  await act(async () => { noel.trouver(3); });
  expect(rpc).toHaveBeenCalledTimes(1);
  expect(rpc).toHaveBeenCalledWith('noel_trouver', { p_heure: 3 });
  expect(noel.trouvees).toEqual([3]);
  expect(noel.annonce).toMatchObject({ heure: 3 });
});

it('recharge les trouvailles déjà enregistrées', async () => {
  lignes.data = [{ heure: 5 }, { heure: 2 }];
  await monter();
  await waitFor(() => expect(noel.trouvees).toEqual([2, 5]));
  await act(async () => { noel.trouver(5); });
  expect(rpc).not.toHaveBeenCalled();
});

it.each([
  ['refus', () => Promise.resolve({ data: null, error: { message: 'réseau' } })],
  ['exception', () => Promise.reject(new Error('Failed to fetch'))],
])('hors ligne (%s) : gardée puis renvoyée au retour du réseau', async (_n, panne) => {
  await monter();
  rpc.mockImplementationOnce(panne);
  await act(async () => { noel.trouver(4); });
  expect(noel.trouvees).toEqual([4]);
  expect(JSON.parse(localStorage.getItem('noel_file_u1'))).toEqual([4]);
  await act(async () => { window.dispatchEvent(new Event('online')); });
  expect(rpc).toHaveBeenCalledTimes(2);
  expect(JSON.parse(localStorage.getItem('noel_file_u1'))).toEqual([]);
});

it('titre gagné : profil rafraîchi, cadeaux annoncés', async () => {
  rpc.mockResolvedValue({ data: { heures: [], titre_gagne: true }, error: null });
  const refresh = await monter();
  await act(async () => { noel.trouver(12); });
  expect(refresh).toHaveBeenCalledTimes(1);
  expect(noel.cadeauxGagnes).toBe(true);
  expect(notifier).not.toHaveBeenCalled(); // Pixie s'en charge
});

it('titre gagné avec Pixie masquée : une notification l’annonce', async () => {
  rpc.mockResolvedValue({ data: { heures: [], titre_gagne: true }, error: null });
  await monter(profil({ show_pixie: false }));
  await act(async () => { noel.trouver(12); });
  expect(notifier).toHaveBeenCalledWith(expect.stringContaining('Minuit, 1899'), 'success', expect.any(Number));
});

it('hors saison : aucun appel', async () => {
  vi.setSystemTime(new Date('2027-03-01T12:00:00Z'));
  await monter();
  await act(async () => { noel.trouver(1); });
  expect(noel).toMatchObject({ saison: false, actif: false });
  expect(rpc).not.toHaveBeenCalled();
  expect(supabase.from).not.toHaveBeenCalled();
});

it('après la fête : le podium est remis une fois, puis le profil rafraîchi', async () => {
  vi.setSystemTime(new Date('2027-01-07T12:00:00Z'));
  rpc.mockResolvedValue({ data: true, error: null });
  const refresh = await monter();
  expect(rpc).toHaveBeenCalledWith('noel_podium');
  expect(refresh).toHaveBeenCalledTimes(1);
  await monter();
  expect(rpc).toHaveBeenCalledTimes(1);
});

it('podium en panne : nouvel essai à la visite suivante', async () => {
  vi.setSystemTime(new Date('2027-01-07T12:00:00Z'));
  rpc.mockResolvedValue({ data: null, error: { message: 'réseau' } });
  await monter();
  await monter();
  expect(rpc).toHaveBeenCalledTimes(2);
});

it('décor coupé : inactif, et le choix est gardé', async () => {
  await monter();
  await act(async () => { noel.setDecorVisible(false); });
  expect(noel).toMatchObject({ saison: true, actif: false, decorVisible: false });
  expect(localStorage.getItem('noel_decor')).toBe('false');
});

it('sans fournisseur : aucune erreur', () => {
  render(<Sonde />);
  expect(noel.actif).toBe(false);
  expect(() => { noel.trouver(1); noel.setDecorVisible(true); noel.revoirScene('nuit'); }).not.toThrow();
});
