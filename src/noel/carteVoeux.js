// La carte de vœux de Noël 1899, dessinée au nom du personnage et rendue en PNG.
// Elle est faite pour être partagée : jamais de type de fée ni de portrait démasqué.
import { repartirTexte } from './reglesNoel';
import { MILIEU } from './scenes/NuitDeNeige';

const L = 1200;
const H = 1600;
const police = (famille) => (taille) => `${taille}px ${famille}`;
const TITRE = police('"Arnold Boecklin", Gismonda, Georgia, serif');
const NOM = police('Gismonda, Georgia, serif');
const TEXTE = (taille) => `italic ${taille}px "AG Garamond Pro", Garamond, Georgia, serif`;

// Téléchargé à part (et non via le cache des images) pour que le dessin reste exportable
async function chargerPortrait(url) {
  if (!url) return null;
  try {
    const arret = new AbortController();
    const minuterie = setTimeout(() => arret.abort(), 8000);
    const reponse = await fetch(url, { cache: 'reload', signal: arret.signal });
    const blob = await reponse.blob();
    clearTimeout(minuterie);
    if (!reponse.ok) return null;
    const adresse = URL.createObjectURL(blob);
    try {
      return await new Promise((oui, non) => { const i = new Image(); i.onload = () => oui(i); i.onerror = non; i.src = adresse; });
    } finally { URL.revokeObjectURL(adresse); }
  } catch {
    return null;
  }
}

export async function dessinerCarte({ nom, portraitMasque }) {
  const [portrait] = await Promise.all([
    chargerPortrait(portraitMasque),
    ...['60px "Arnold Boecklin"', '60px Gismonda', 'italic 40px "AG Garamond Pro"'].map(p => document.fonts?.load?.(p).catch(() => {})),
  ]);
  const toile = document.createElement('canvas');
  toile.width = L; toile.height = H;
  const ctx = toile.getContext('2d');

  // Ciel, étoiles et lueur
  const ciel = ctx.createLinearGradient(0, 0, 0, H);
  [[0, '#060d22'], [0.45, '#16305a'], [0.72, '#4d6d97'], [0.86, '#d9a77a']].forEach(([o, c]) => ciel.addColorStop(o, c));
  ctx.fillStyle = ciel; ctx.fillRect(0, 0, L, H);
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 130; i++) { ctx.globalAlpha = 0.25 + Math.random() * 0.7; ctx.beginPath(); ctx.arc(Math.random() * L, Math.random() * H * 0.7, 0.8 + Math.random() * 2, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
  const X = L / 2; const Y = 690; const R = 270;
  const halo = ctx.createRadialGradient(X, Y, R * 0.8, X, Y, R * 2);
  halo.addColorStop(0, 'rgba(255,240,200,0.75)'); halo.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = halo; ctx.fillRect(0, 0, L, H);

  // Toits enneigés
  ctx.save(); ctx.translate(-200, 670); ctx.fillStyle = '#0c1a36'; ctx.fill(new Path2D(MILIEU.paysage.murs)); ctx.fillStyle = '#dbe7f4'; ctx.fill(new Path2D(MILIEU.paysage.neige)); ctx.restore();

  // Neige
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 170; i++) { ctx.globalAlpha = 0.3 + Math.random() * 0.6; ctx.beginPath(); ctx.arc(Math.random() * L, Math.random() * H, 1.5 + Math.random() * 5, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;

  // La lune porte le portrait
  ctx.save();
  ctx.beginPath(); ctx.arc(X, Y, R, 0, 7); ctx.clip();
  ctx.fillStyle = '#fbf1cf'; ctx.fillRect(X - R, Y - R, 2 * R, 2 * R);
  if (portrait) {
    const k = Math.max((2 * R) / portrait.width, (2 * R) / portrait.height);
    ctx.drawImage(portrait, X - (portrait.width * k) / 2, Y - R, portrait.width * k, portrait.height * k);
  } else {
    ctx.fillStyle = '#1b0f08'; ctx.translate(X, Y + R); ctx.scale(2, 2);
    ctx.fill(new Path2D('M-120 0C-112 -52 -70 -66 -34 -74C-30 -84 -30 -92 -33 -100C-46 -112 -50 -130 -46 -150L44 -150C46 -138 47 -128 46 -121L56 -106C58 -102 55 -100 49 -99C51 -92 49 -88 45 -87C46 -78 40 -73 26 -76C26 -70 30 -66 36 -64C74 -58 112 -46 120 0ZM-66 -148C-30 -160 34 -160 66 -148C68 -142 60 -140 44 -142L-44 -142C-60 -140 -68 -142 -66 -148ZM-42 -146L-38 -232C-12 -238 16 -238 40 -232L42 -146Z'));
  }
  ctx.restore();
  const or = ctx.createLinearGradient(0, 0, L, H);
  [[0, '#f6dc8e'], [0.5, '#ac882e'], [1, '#f0cd72']].forEach(([o, c]) => or.addColorStop(o, c));
  ctx.strokeStyle = or; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(X, Y, R, 0, 7); ctx.stroke();

  // Textes
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(4,10,26,0.95)'; ctx.shadowBlur = 22;
  const ecrire = (texte, fonte, tailleMax, y, couleur, lignesMax = 1) => {
    const mesurer = (t, taille) => { ctx.font = fonte(taille); return ctx.measureText(t).width; };
    const { lignes, taille } = repartirTexte(mesurer, texte, 960, tailleMax, lignesMax);
    ctx.font = fonte(taille); ctx.fillStyle = couleur;
    lignes.forEach((l, i) => ctx.fillText(l, X, y + (i - (lignes.length - 1) / 2) * taille * 1.12));
  };
  ecrire('Joyeux Noël', TITRE, 170, 235, '#fff7dc');
  ecrire(nom, NOM, 104, 1130, '#ffdf94', 2);
  ecrire('vous adresse ses vœux les plus féeriques', TEXTE, 48, 1375, '#fff7dc');
  ecrire('Paris, décembre 1899', TEXTE, 42, 1465, '#fff7dc');
  ctx.shadowBlur = 0;

  // Cadre
  ctx.strokeStyle = or; ctx.lineWidth = 14; ctx.strokeRect(38, 38, L - 76, H - 76);
  ctx.lineWidth = 3; ctx.strokeRect(62, 62, L - 124, H - 124);
  [[62, 62], [L - 62, 62], [62, H - 62], [L - 62, H - 62]].forEach(([x, y]) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillStyle = or; ctx.fillRect(-22, -22, 44, 44); ctx.fillStyle = '#4b0221'; ctx.fillRect(-11, -11, 22, 22); ctx.restore();
  });

  return new Promise((oui, non) => { toile.toBlob(b => (b ? oui(b) : non(new Error('carte illisible'))), 'image/png'); });
}
