import { render, screen, fireEvent, act, within } from '@testing-library/react';

const { trouver } = vi.hoisted(() => ({ trouver: vi.fn() }));
vi.mock('../NoelContext', () => ({ useNoel: () => ({ trouver, trouvees: [] }) }));

import OuvertureNoel from '../OuvertureNoel';
import { creerGrille, gratter, partDegagee } from '../VitreGivree';

const heros = (extra = {}) => ({
  nom: 'Jeanne', typeFee: 'Fouinard', portraitMasque: 'm.png', portraitDemasque: 'd.png', trouble: false, etrennes: ['Jeanne', 'Émet'], ...extra,
});
const reduire = (matches) => { window.matchMedia = (q) => ({ matches: q.includes('reduced') && matches, addEventListener() {}, removeEventListener() {} }); };
// Contexte 2D factice : toute méthode existe et ne fait rien
const ctx = new Proxy({}, {
  get: (c, k) => c[k] ?? (k === 'measureText' ? (t) => ({ width: t.length * 10 })
    : k === 'getImageData' ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
    : () => ({ addColorStop() {} })),
  set: (c, k, v) => { c[k] = v; return true; },
});

let getContext;
beforeEach(() => {
  trouver.mockReset(); reduire(false);
  document.body.innerHTML = '';
  getContext = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx);
});
afterEach(() => { getContext.mockRestore(); vi.useRealTimers(); });

const ouvrir = (scene, props = {}) => {
  const onFin = vi.fn();
  const r = render(<OuvertureNoel heros={heros()} scene={scene} onFin={onFin} {...props} />);
  return { onFin, ...r };
};

describe('la vitre', () => {
  it('porte le nom du personnage et cache la scène au clavier', () => {
    ouvrir('salon');
    expect(screen.getByRole('heading', { name: /Jeanne/ })).toBeInTheDocument();
    expect(document.querySelector('canvas')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Entrer' })).toBeNull();
    expect(document.querySelector('.noel-cadre')).toHaveAttribute('inert');
  });
  it('un nom de 60 caractères reste entier', () => {
    const nom = 'É'.repeat(60);
    ouvrir('nuit', { heros: heros({ nom }) });
    expect(screen.getByRole('heading').textContent).toContain(nom);
  });
  it('« Passer » et Échap ferment tout de suite', () => {
    const { onFin } = ouvrir('salon');
    fireEvent.click(screen.getByRole('button', { name: 'Passer' }));
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onFin).toHaveBeenCalledTimes(2);
  });
  it('« Dégivrer » montre la scène, sans donner l’heure 7', async () => {
    vi.useFakeTimers();
    const { onFin } = ouvrir('salon');
    fireEvent.click(screen.getByRole('button', { name: 'Dégivrer' }));
    await act(async () => { vi.advanceTimersByTime(3000); });
    expect(document.querySelector('canvas')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Entrer' }));
    expect(onFin).toHaveBeenCalledTimes(1);
    expect(trouver).not.toHaveBeenCalled();
  });
  it('dégivrée en entier au clavier : heure 7', async () => {
    vi.useFakeTimers();
    ouvrir('salon');
    const canvas = document.querySelector('canvas');
    const aller = (key, n) => { for (let i = 0; i < n; i++) fireEvent.keyDown(canvas, { key }); };
    aller('ArrowUp', 30); aller('ArrowLeft', 30);
    for (let l = 0; l < 30; l++) { aller(l % 2 ? 'ArrowLeft' : 'ArrowRight', 30); aller('ArrowDown', 1); }
    expect(trouver).toHaveBeenCalledWith(7);
  });
  it('le frottement continue par-dessus les boutons : heure 7 à la souris', () => {
    ouvrir('salon');
    const passer = screen.getByRole('button', { name: 'Passer' });
    const glisser = (cible, x, y, type = 'pointermove') => {
      const e = new MouseEvent(type, { bubbles: true, clientX: x, clientY: y });
      Object.defineProperty(e, 'pointerType', { value: 'mouse' });
      fireEvent(cible, e);
    };
    glisser(document.querySelector('canvas'), 0, 0, 'pointerdown');
    for (let y = 0, s = 0; y <= window.innerHeight; y += 50, s++) glisser(passer, s % 2 ? 0 : window.innerWidth, y);
    for (let x = 0, s = 0; x <= window.innerWidth; x += 50, s++) glisser(passer, x, s % 2 ? 0 : window.innerHeight);
    expect(trouver).toHaveBeenCalledWith(7);
  });
  it('canvas indisponible : la scène s’affiche directement', () => {
    getContext.mockReturnValue(null);
    ouvrir('nuit');
    expect(screen.getByRole('button', { name: 'Entrer' })).toBeInTheDocument();
  });
  it('animations réduites : scène fixe, sans canvas, heure 7 possible', () => {
    reduire(true);
    ouvrir('salon');
    expect(document.querySelector('canvas')).toBeNull();
    expect(document.querySelector('.noel-fixe')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Essuyer la vitre' }));
    expect(trouver).toHaveBeenCalledWith(7);
  });
  it('rend la main à l’appli en partant', () => {
    const racine = document.createElement('div'); racine.id = 'root'; document.body.append(racine);
    const { unmount } = ouvrir('salon');
    expect(racine).toHaveAttribute('inert');
    unmount();
    expect(racine).not.toHaveAttribute('inert');
  });
  it('mesure la surface dégagée', () => {
    const g = creerGrille(1000, 800);
    expect(partDegagee(g)).toBe(0);
    gratter(g, 0, 400, 1000, 400, 200);
    expect(partDegagee(g)).toBeGreaterThan(0.4);
    expect(partDegagee(g)).toBeLessThan(0.6);
    gratter(g, 0, 100, 1000, 100, 200); gratter(g, 0, 700, 1000, 700, 200);
    expect(partDegagee(g)).toBe(1);
  });
});

describe('les scènes', () => {
  const revoir = (scene, h) => ouvrir(scene, { sansGivre: true, ...(h && { heros: h }) });
  const clic = (el) => fireEvent.click(el);
  const clavier = (el) => fireEvent.keyDown(el, { key: 'Enter' });

  describe.each([['clic', clic], ['clavier', clavier]])('au %s', (_n, geste) => {
    it('heure 1 : souffler toutes les bougies', () => {
      revoir('salon');
      const bougies = screen.getAllByRole('button', { name: /^Bougie/ });
      bougies.slice(1).forEach(geste);
      expect(trouver).not.toHaveBeenCalled();
      geste(bougies[0]);
      expect(trouver).toHaveBeenCalledWith(1);
    });
    it('heure 2 : secouer l’étrenne trois fois', () => {
      revoir('salon');
      const e = screen.getByRole('button', { name: /étrenne/i });
      geste(e); geste(e);
      expect(trouver).not.toHaveBeenCalled();
      geste(e);
      expect(trouver).toHaveBeenCalledWith(2);
    });
    it('heure 3 : l’étoile filante', () => {
      revoir('nuit');
      geste(screen.getByRole('button', { name: /étoile/i }));
      expect(trouver).toHaveBeenCalledWith(3);
    });
    it('heure 4 : les deux chats', () => {
      revoir('nuit');
      const [a, b] = screen.getAllByRole('button', { name: /chat/i });
      geste(a);
      expect(trouver).not.toHaveBeenCalled();
      geste(b);
      expect(trouver).toHaveBeenCalledWith(4);
    });
    it('heure 5 : trois coups au miroir', () => {
      revoir('fees');
      const m = screen.getByRole('button', { name: /miroir/i });
      geste(m); geste(m);
      expect(trouver).not.toHaveBeenCalled();
      geste(m);
      expect(trouver).toHaveBeenCalledWith(5);
    });
    it('heure 6 : la fée cachée', () => {
      revoir('fees');
      geste(screen.getByRole('button', { name: /ombre/i }));
      expect(trouver).toHaveBeenCalledWith(6);
    });
  });

  it.each(['salon', 'nuit', 'fees'])('%s : image cassée ou absente → silhouette', (scene) => {
    revoir(scene, heros({ portraitDemasque: null }));
    const image = document.querySelector('image');
    expect(image).toHaveAttribute('href', 'm.png');
    fireEvent.error(image);
    expect(document.querySelector('image')).toBeNull();
    expect(screen.getAllByTestId('silhouette').length).toBeGreaterThan(0);
  });
  it('le miroir finit par montrer le portrait démasqué', async () => {
    vi.useFakeTimers();
    revoir('fees');
    expect(document.querySelector('.noel-miroir-revele')).toBeNull();
    await act(async () => { vi.advanceTimersByTime(6000); });
    expect(document.querySelector('.noel-miroir-revele')).toBeInTheDocument();
    expect(document.querySelector('image[href="d.png"]')).toBeInTheDocument();
  });
  it('Enfoui non révélé : miroir trouble et type absent', async () => {
    vi.useFakeTimers();
    revoir('fees', heros({ trouble: true, typeFee: null, portraitDemasque: null }));
    await act(async () => { vi.advanceTimersByTime(6000); });
    expect(document.body.textContent).toMatch(/miroir se trouble/i);
    expect(document.querySelector('.noel-miroir-revele')).toBeNull();
    expect(document.body.innerHTML).not.toMatch(/Fouinard|d\.png/);
  });
  it('les étrennes portent les noms, le journal aussi', () => {
    const { unmount } = revoir('salon');
    expect(within(document.querySelector('svg')).getByText('Émet')).toBeInTheDocument();
    unmount();
    revoir('nuit');
    expect(within(document.querySelector('svg')).getAllByText(/Jeanne/).length).toBeGreaterThan(0);
  });
});
