import { render, screen, fireEvent, act } from '@testing-library/react';

const { noel, invoke } = vi.hoisted(() => ({ noel: {}, invoke: vi.fn() }));
vi.mock('../NoelContext', () => ({ useNoel: () => noel }));
vi.mock('../../config/supabase', () => ({ supabase: { functions: { invoke } } }));
vi.mock('../../context/UserContext', () => ({ useUserContext: () => ({ session: { user: { id: 'u1' } } }) }));
vi.mock('../../utils/supabaseGameData', () => ({ logOutilUsage: vi.fn() }));
vi.mock('../CadeauxNoel', () => ({ default: () => <p>Vos cadeaux</p> }));
vi.mock('../ClassementNoel', () => ({ default: () => <p>Le classement</p> }));
vi.mock('react-leaflet', () => ({ Marker: ({ eventHandlers, icon, children }) => <button onClick={eventHandlers.click} data-html={icon.options.html}>lanterne{children}</button>, Tooltip: ({ children }) => <i>{children}</i> }));

import HorlogeNoel from '../HorlogeNoel';
import OeufNoel from '../OeufNoel';
import LogoHeritiers from '../LogoHeritiers';
import LanterneChatNoir from '../LanterneChatNoir';
import TraducteurArgot from '../../components/TraducteurArgot';
import DiceRoller from '../../components/DiceRoller';

beforeEach(() => {
  localStorage.clear(); invoke.mockReset();
  Object.assign(noel, { saison: true, actif: true, trouvees: [], trouver: vi.fn(), revoirScene: vi.fn(), cadeauxGagnes: false, fermerCadeaux: vi.fn(), pixieMasquee: false, sceneCourante: 'nuit' });
});
const ouvrirHorloge = (profile = { badges: [] }) => {
  render(<HorlogeNoel userProfile={{ id: 'u1', profile }} />);
  fireEvent.click(screen.getByRole('button', { name: /horloge de noël/i }));
};

describe('horloge', () => {
  it('compte les coups sans donner le moindre indice', () => {
    noel.trouvees = [1, 5, 9];
    ouvrirHorloge();
    expect(screen.getByText(/3 sur 12/)).toBeInTheDocument();
    expect(screen.getByText('Le classement')).toBeInTheDocument();
    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.getByRole('dialog').textContent).not.toMatch(/sapin|étrenne s|matou|miroir|bonnet|lanterne|houx|argot|enseigne|cristal/i);
  });
  it('ne propose de revoir que les scènes découvertes', () => {
    localStorage.setItem('noel_scenes_u1', JSON.stringify({ vues: ['nuit'], derniere: 'nuit' }));
    ouvrirHorloge();
    expect(screen.queryByRole('button', { name: 'Le Salon' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'La Nuit de neige' }));
    expect(noel.revoirScene).toHaveBeenCalledWith({ scene: 'nuit', givre: false });
  });
  it('permet de regivrer la vitre', () => {
    ouvrirHorloge();
    fireEvent.click(screen.getByRole('button', { name: /givrer la vitre/i }));
    expect(noel.revoirScene).toHaveBeenCalledWith({ scene: 'nuit', givre: true });
  });
  it('bonnet sur l’horloge seulement si Pixie est masquée', () => {
    const { unmount } = render(<HorlogeNoel userProfile={{ id: 'u1', profile: {} }} />);
    expect(screen.queryByRole('button', { name: /bonnet/i })).toBeNull();
    unmount();
    noel.pixieMasquee = true;
    render(<HorlogeNoel userProfile={{ id: 'u1', profile: {} }} />);
    const bonnet = screen.getByRole('button', { name: /bonnet/i });
    for (let i = 0; i < 4; i++) fireEvent.click(bonnet);
    expect(noel.trouver).not.toHaveBeenCalled();
    fireEvent.click(bonnet);
    expect(noel.trouver).toHaveBeenCalledWith(8);
  });
  it('s’ouvre d’elle-même sur les cadeaux au douzième coup', () => {
    noel.cadeauxGagnes = true; noel.trouvees = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    render(<HorlogeNoel userProfile={{ id: 'u1', profile: { badges: ['minuit_1899'] } }} />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Vos cadeaux')).toBeInTheDocument();
  });
  it('Échap referme', () => {
    ouvrirHorloge();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

describe('easter eggs de l’appli', () => {
  it('rien ne s’affiche quand Noël est inactif', () => {
    noel.actif = false;
    const { container } = render(<><OeufNoel heure={10} nom="houx">x</OeufNoel><LanterneChatNoir /></>);
    expect(container).toBeEmptyDOMElement();
  });
  it('le houx de la piste de dés, seulement piste ouverte', () => {
    render(<DiceRoller />);
    expect(screen.queryByRole('button', { name: /houx/i })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /ouvrir le lanceur/i }));
    fireEvent.click(screen.getByRole('button', { name: /houx/i }));
    expect(noel.trouver).toHaveBeenCalledWith(10);
  });
  it('la lanterne du Chat Noir', () => {
    render(<LanterneChatNoir />);
    fireEvent.click(screen.getByRole('button', { name: /lanterne/ }));
    expect(noel.trouver).toHaveBeenCalledWith(9);
  });
  it.each(['noël', ' NOEL ', 'Noël !'])('« %s » en argot, sans appel à l’IA', async (texte) => {
    render(<TraducteurArgot onBack={() => {}} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: texte } });
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /traduire/i })); });
    expect(noel.trouver).toHaveBeenCalledWith(11);
    expect(invoke).not.toHaveBeenCalled();
  });
  it('hors saison, « Noël » part normalement au traducteur', async () => {
    noel.actif = false; invoke.mockResolvedValue({ data: { traduction: 'ok' }, error: null });
    render(<TraducteurArgot onBack={() => {}} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Noël' } });
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /traduire/i })); });
    expect(invoke).toHaveBeenCalledTimes(1);
  });
  it('douze coups sur le logo, qui garde son rôle', () => {
    const accueil = vi.fn();
    render(<LogoHeritiers onAccueil={accueil} />);
    const logo = screen.getByRole('button', { name: /accueil/i });
    for (let i = 0; i < 11; i++) fireEvent.click(logo);
    expect(noel.trouver).not.toHaveBeenCalled();
    fireEvent.click(logo);
    expect(noel.trouver).toHaveBeenCalledWith(12);
    expect(accueil).toHaveBeenCalledTimes(12);
  });
});
