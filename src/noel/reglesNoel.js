// Règles de Noël 1899 : dates, tirages et secret des Enfouis (aucun affichage ici).
export const SCENES = ['salon', 'nuit', 'fees'];

// Du 7 au 31 janvier 2027, heure de Paris : remise des titres du podium.
export function estTempsDuPodium(date = new Date()) {
  const jour = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
  return jour >= '2027-01-07' && jour <= '2027-01-31';
}

export function estSaisonNoel(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Paris', month: 'numeric', day: 'numeric' }).formatToParts(date);
  const lire = (type) => Number(parts.find(p => p.type === type).value);
  const mois = lire('month');
  return mois === 12 || (mois === 1 && lire('day') <= 6);
}

// Les trois scènes sortent une fois chacune, puis au hasard sans répétition immédiate.
export function choisirScene(etat, alea = Math.random) {
  const vues = Array.isArray(etat?.vues) ? etat.vues.filter(s => SCENES.includes(s)) : [];
  const jamaisVues = SCENES.filter(s => !vues.includes(s));
  const choix = jamaisVues.length ? jamaisVues : SCENES.filter(s => s !== etat.derniere);
  const scene = choix[Math.min(choix.length - 1, Math.floor(alea() * choix.length))];
  return { scene, etat: { vues: [...new Set([...vues, scene])], derniere: scene } };
}

export function choisirPersonnage(persos, index) {
  if (!persos?.length) return { perso: null, index: 0 };
  const i = Number.isInteger(index) && index >= 0 ? index % persos.length : 0;
  return { perso: persos[i], index: (i + 1) % persos.length };
}

// Un Enfoui non révélé reste « trouble » : ni type de fée, ni portrait démasqué.
// Un type introuvable dans les données de jeu est traité avec la même prudence.
export function preparerHeros(perso, pseudo, fairyData, persos = []) {
  const etrennes = persos.map(p => p.nom?.trim()).filter(Boolean).slice(0, 3);
  if (!perso) {
    return { nom: pseudo?.trim() || 'Héritier', typeFee: null, portraitMasque: null, portraitDemasque: null, trouble: false, etrennes };
  }
  const fee = perso.type_fee ? fairyData?.[perso.type_fee] : null;
  const trouble = Boolean(perso.type_fee) && !perso.is_unmasked_revealed && (!fee || fee.isEnfoui);
  return {
    nom: perso.nom?.trim() || pseudo?.trim() || 'Héritier',
    typeFee: trouble ? null : perso.type_fee || null,
    portraitMasque: perso.portrait_masked_url || null,
    portraitDemasque: trouble ? null : perso.portrait_unmasked_url || null,
    trouble,
    etrennes,
  };
}

export function lireLocal(cle, defaut, stockage = 'localStorage') {
  try {
    const brut = window[stockage].getItem(cle);
    return brut === null ? defaut : JSON.parse(brut);
  } catch {
    return defaut;
  }
}

export function ecrireLocal(cle, valeur, stockage = 'localStorage') {
  try {
    window[stockage].setItem(cle, JSON.stringify(valeur));
  } catch { /* navigation privée : tant pis, la fête se joue quand même */ }
}

// Répartit un texte sur plusieurs lignes et réduit la taille jusqu'à ce qu'il tienne en entier.
// mesurer(texte, taille) renvoie une largeur.
export function repartirTexte(mesurer, texte, largeur, tailleMax, lignesMax = 2) {
  const mots = texte.split(/\s+/).filter(Boolean);
  for (let taille = tailleMax; ; taille *= 0.92) {
    const lignes = [];
    for (const mot of mots) {
      const suite = lignes.length ? `${lignes[lignes.length - 1]} ${mot}` : mot;
      if (lignes.length && mesurer(suite, taille) <= largeur) lignes[lignes.length - 1] = suite;
      else lignes.push(mot);
    }
    if (taille < 4 || (lignes.length <= lignesMax && lignes.every(l => mesurer(l, taille) <= largeur))) return { lignes, taille };
  }
}
