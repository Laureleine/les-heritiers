import { render, screen, within } from '@testing-library/react';

const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock('../../config/supabase', () => ({ supabase: { rpc } }));
import ClassementNoel from '../ClassementNoel';

const ligne = (rang, pseudo, total, moi = false) => ({ rang, pseudo, total, moi });
const afficher = (data, error = null) => { rpc.mockResolvedValue({ data, error }); render(<ClassementNoel />); };

describe('classement de Noël', () => {
  it('situe le joueur parmi les autres', async () => {
    afficher([ligne(1, 'Ada', 9), ligne(2, 'Bob', 4, true), ligne(null, 'Auteur', 12)]);
    expect(await screen.findByText(/2e sur 2/)).toBeInTheDocument();
    const lignes = screen.getAllByRole('listitem');
    expect(lignes).toHaveLength(3);
    expect(lignes[1]).toHaveAttribute('aria-current', 'true');
    expect(within(lignes[1]).getByText(/vous/)).toBeInTheDocument();
    expect(lignes[2]).toHaveTextContent(/hors concours/i);
    expect(rpc).toHaveBeenCalledWith('noel_classement');
    expect(lignes[0]).toHaveTextContent('🥇');
    expect(lignes[2]).not.toHaveTextContent(/🥇|🥈|🥉/);
    expect(screen.getByText(/À nombre égal de surprises/)).toHaveTextContent(/une surprise bien à eux/);
    expect(screen.queryByText(/titre/i)).toBeNull(); // la récompense reste secrète
  });
  it('écrit « 1er » pour le premier', async () => {
    afficher([ligne(1, 'Ada', 1, true)]);
    expect(await screen.findByText(/1er sur 1/)).toBeInTheDocument();
  });
  it('invite celui qui n’a rien trouvé', async () => {
    afficher([ligne(1, 'Ada', 9)]);
    expect(await screen.findByText(/première surprise/)).toBeInTheDocument();
  });
  it('hors concours : ni rang ni invitation', async () => {
    afficher([ligne(1, 'Ada', 9), ligne(null, 'Auteur', 5, true)]);
    await screen.findByText('Ada');
    expect(screen.queryByText(/première surprise|Vous êtes/)).toBeNull();
  });
  it('panne : un message, rien ne casse', async () => {
    afficher(null, { message: 'réseau' });
    expect(await screen.findByText(/indisponible/)).toBeInTheDocument();
  });
});
