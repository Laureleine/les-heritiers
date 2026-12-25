import {
  estSaisonNoel, estTempsDuPodium, choisirScene, SCENES, choisirPersonnage, preparerHeros, lireLocal, ecrireLocal, repartirTexte,
} from '../reglesNoel';

const fairyData = { Ange: { isEnfoui: true }, Fouinard: { isEnfoui: false } };
const perso = (extra = {}) => ({
  id: '1', nom: 'Jeanne', type_fee: 'Fouinard', portrait_masked_url: 'm.png', portrait_unmasked_url: 'd.png',
  is_unmasked_revealed: false, ...extra,
});

describe('saison', () => {
  it.each([
    ['2026-11-30T22:59:00Z', false], // 30/11 23:59 à Paris
    ['2026-11-30T23:00:00Z', true],
    ['2026-12-25T12:00:00Z', true],
    ['2027-01-06T22:59:00Z', true],
    ['2027-01-06T23:00:00Z', false], // 07/01 00:00 à Paris
    ['2027-07-14T12:00:00Z', false],
  ])('%s → %s', (iso, attendu) => expect(estSaisonNoel(new Date(iso))).toBe(attendu));
  it.each([
    ['2026-12-25T12:00:00Z', false],
    ['2027-01-06T22:59:00Z', false],
    ['2027-01-06T23:00:00Z', true], // 07/01 00:00 à Paris
    ['2027-01-31T12:00:00Z', true],
    ['2027-02-01T12:00:00Z', false],
    ['2028-01-10T12:00:00Z', false],
  ])('podium %s → %s', (iso, attendu) => expect(estTempsDuPodium(new Date(iso))).toBe(attendu));
});

describe('tirage des scènes', () => {
  it('donne les trois scènes avant toute répétition', () => {
    let etat;
    const tirees = [0, 1, 2].map(() => { const r = choisirScene(etat); etat = r.etat; return r.scene; });
    expect([...tirees].sort()).toEqual([...SCENES].sort());
  });
  it('ne répète jamais la même deux fois de suite', () => {
    let etat; let precedente = null;
    for (let i = 0; i < 60; i++) {
      const r = choisirScene(etat);
      expect(r.scene).not.toBe(precedente);
      precedente = r.scene; etat = r.etat;
    }
  });
  it('supporte un état enregistré abîmé', () => {
    expect(SCENES).toContain(choisirScene({ vues: 'oups' }).scene);
    expect(SCENES).toContain(choisirScene(null).scene);
  });
});

describe('personnage', () => {
  it('passe à tour de rôle et revient au premier', () => {
    const l = [{ id: 'a' }, { id: 'b' }];
    expect(choisirPersonnage(l, 0)).toEqual({ perso: l[0], index: 1 });
    expect(choisirPersonnage(l, 1)).toEqual({ perso: l[1], index: 0 });
    expect(choisirPersonnage(l, 7).perso).toBe(l[1]);
    expect(choisirPersonnage(l, 'x').perso).toBe(l[0]);
  });
  it('sans personnage : le pseudo', () => {
    expect(choisirPersonnage([], 3)).toEqual({ perso: null, index: 0 });
    const h = preparerHeros(null, 'Azghâl', fairyData, []);
    expect(h).toMatchObject({ nom: 'Azghâl', typeFee: null, portraitMasque: null, portraitDemasque: null, trouble: false });
    expect(preparerHeros(null, undefined, fairyData, []).nom).toBe('Héritier');
  });
  it('personnage ordinaire : tout est montré', () => {
    expect(preparerHeros(perso(), 'x', fairyData, [perso(), perso({ nom: 'Émet' })])).toEqual({
      nom: 'Jeanne', typeFee: 'Fouinard', portraitMasque: 'm.png', portraitDemasque: 'd.png', trouble: false, etrennes: ['Jeanne', 'Émet'],
    });
  });
  it('Enfoui non révélé : rien ne filtre', () => {
    expect(preparerHeros(perso({ type_fee: 'Ange' }), 'x', fairyData, [])).toMatchObject({ trouble: true, typeFee: null, portraitDemasque: null, portraitMasque: 'm.png' });
  });
  it('type inconnu ou données absentes : prudence', () => {
    expect(preparerHeros(perso({ type_fee: 'Mystère' }), 'x', fairyData, [])).toMatchObject({ trouble: true, typeFee: null, portraitDemasque: null });
    expect(preparerHeros(perso(), 'x', undefined, []).trouble).toBe(true);
  });
  it('Enfoui révélé : montré', () => {
    expect(preparerHeros(perso({ type_fee: 'Ange', is_unmasked_revealed: true }), 'x', fairyData, [])).toMatchObject({ trouble: false, typeFee: 'Ange', portraitDemasque: 'd.png' });
  });
  it('au plus trois étrennes, sans nom vide', () => {
    const l = ['A', '', 'B', 'C', 'D'].map(nom => perso({ nom }));
    expect(preparerHeros(l[0], 'x', fairyData, l).etrennes).toEqual(['A', 'B', 'C']);
  });
});

describe('stockage bloqué', () => {
  it('ne lève jamais d’erreur', () => {
    const lire = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('bloqué'); });
    const ecrire = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('bloqué'); });
    expect(lireLocal('k', 'défaut')).toBe('défaut');
    expect(() => ecrireLocal('k', 1)).not.toThrow();
    lire.mockRestore(); ecrire.mockRestore();
  });
  it('JSON abîmé → valeur par défaut', () => {
    localStorage.setItem('k', '{oups');
    expect(lireLocal('k', [])).toEqual([]);
  });
});

describe('texte ajusté', () => {
  const mesurer = (t, taille) => t.length * taille * 0.5;
  it.each(['Ange', 'Marie-Antoinette Éléonore de La Rochefoucauld-Montmorency', 'X'.repeat(60)])('%s tient en entier', (nom) => {
    const { lignes, taille } = repartirTexte(mesurer, nom, 600, 120, 3);
    expect(lignes.join(' ')).toBe(nom);
    expect(lignes.length).toBeLessThanOrEqual(3);
    lignes.forEach(l => expect(mesurer(l, taille)).toBeLessThanOrEqual(600));
  });
});
