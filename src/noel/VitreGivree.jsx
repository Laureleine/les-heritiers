// La vitre givrée : un givre opaque porte le nom en cristaux, le joueur le frotte pour découvrir la scène.
import React, { useEffect, useRef } from 'react';
import { repartirTexte } from './reglesNoel';

const SEUIL_FONTE = 0.45;
const SEUIL_COMPLET = 0.95;
const PAUSE_AVANT_FONTE = 1300; // le givre attend tant qu'on frotte
const DUREE_FONTE = 1500;
const DUREE_NOM = 1800;

// ── Surface dégagée, mesurée sur une grille réduite ─────────────────────────
export function creerGrille(largeur, hauteur) {
  const cols = 40;
  const lignes = Math.max(10, Math.round((cols * hauteur) / largeur));
  return { largeur, hauteur, cols, lignes, vues: new Uint8Array(cols * lignes), n: 0 };
}
export function gratter(g, x0, y0, x1, y1, rayon) {
  const dx = x1 - x0; const dy = y1 - y0; const l2 = dx * dx + dy * dy;
  for (let i = 0; i < g.vues.length; i++) {
    if (g.vues[i]) continue;
    const x = ((i % g.cols) + 0.5) * (g.largeur / g.cols);
    const y = (Math.floor(i / g.cols) + 0.5) * (g.hauteur / g.lignes);
    const t = l2 ? Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / l2)) : 0;
    if ((x - x0 - t * dx) ** 2 + (y - y0 - t * dy) ** 2 <= rayon * rayon) { g.vues[i] = 1; g.n++; }
  }
}
export const partDegagee = (g) => g.n / g.vues.length;

// ── Peinture du givre ───────────────────────────────────────────────────────
function fougere(ctx, x, y, angle, longueur, niveau) {
  const pas = longueur / 9;
  ctx.beginPath(); ctx.moveTo(x, y);
  const noeuds = [];
  for (let i = 1; i <= 9; i++) {
    angle += (Math.random() - 0.5) * 0.16;
    x += Math.cos(angle) * pas; y += Math.sin(angle) * pas;
    ctx.lineTo(x, y); noeuds.push([x, y, 1 - i / 10]);
  }
  ctx.stroke();
  if (niveau === 0) return;
  noeuds.forEach(([nx, ny, reste]) => {
    [-1, 1].forEach(cote => fougere(ctx, nx, ny, angle + cote * 0.95, longueur * 0.36 * reste + 3, niveau - 1));
  });
}
function peindreGivre(ctx, l, h) {
  const fond = ctx.createRadialGradient(l / 2, h / 2, 0, l / 2, h / 2, Math.hypot(l, h) / 2);
  fond.addColorStop(0, '#4f7396'); fond.addColorStop(0.55, '#7fa3c2'); fond.addColorStop(1, '#dcebf6');
  ctx.fillStyle = fond; ctx.fillRect(0, 0, l, h);
  for (let i = 0; i < 70; i++) { // nappes laiteuses
    const x = Math.random() * l; const y = Math.random() * h; const r = 40 + Math.random() * Math.min(l, h) * 0.3;
    const n = ctx.createRadialGradient(x, y, 0, x, y, r);
    n.addColorStop(0, 'rgba(235,245,255,0.13)'); n.addColorStop(1, 'rgba(235,245,255,0)');
    ctx.fillStyle = n; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.lineCap = 'round';
  const tour = 2 * (l + h);
  const nb = Math.round(tour / 75);
  for (let i = 0; i < nb; i++) { // fougères de glace, depuis les bords
    let d = (i / nb) * tour + Math.random() * 40; let x; let y; let a;
    if (d < l) { x = d; y = 0; a = Math.PI / 2; } else if ((d -= l) < h) { x = l; y = d; a = Math.PI; } else if ((d -= h) < l) { x = d; y = h; a = -Math.PI / 2; } else { x = 0; y = d - l; a = 0; }
    ctx.strokeStyle = `rgba(255,255,255,${0.25 + Math.random() * 0.4})`;
    ctx.lineWidth = 0.7 + Math.random() * 0.9;
    fougere(ctx, x, y, a + (Math.random() - 0.5) * 0.9, Math.min(l, h) * (0.16 + Math.random() * 0.24), 2);
  }
  for (let i = 0; i < (l * h) / 900; i++) { // grains
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.5})`;
    ctx.fillRect(Math.random() * l, Math.random() * h, 1.3, 1.3);
  }
}
function cristal(ctx, x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + x;
    ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  ctx.stroke();
}
// Le nom, peint à part puis reporté bande par bande sur le givre
function peindreNom(nom, l, h, dpr) {
  const toile = document.createElement('canvas');
  toile.width = Math.round(l * dpr); toile.height = Math.round(h * dpr);
  const ctx = toile.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.scale(dpr, dpr);
  const police = (t) => `${t}px "Arnold Boecklin", Gismonda, Georgia, serif`;
  const mesurer = (texte, t) => { ctx.font = police(t); return ctx.measureText(texte).width; };
  const { lignes, taille } = repartirTexte(mesurer, nom, l * 0.86, Math.min(190, h * 0.24, l * 0.24), 3);
  ctx.font = police(taille); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const interligne = taille * 1.08;
  const y0 = h * 0.44 - ((lignes.length - 1) * interligne) / 2;
  const ecrire = (methode) => lignes.forEach((t, i) => ctx[methode](t, l / 2, y0 + i * interligne));
  ctx.shadowColor = 'rgba(8,28,56,0.95)'; ctx.shadowBlur = taille * 0.22; ctx.fillStyle = '#17395c'; ecrire('fillText'); ecrire('fillText');
  ctx.shadowColor = 'rgba(200,235,255,0.9)'; ctx.shadowBlur = taille * 0.07; ctx.fillStyle = '#ffffff'; ecrire('fillText');
  ctx.shadowBlur = 0;
  const { data } = ctx.getImageData(0, 0, toile.width, toile.height);
  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  for (let essai = 0, faits = 0; essai < 60000 && faits < 420; essai++) { // givre accroché aux lettres
    const x = Math.floor(Math.random() * toile.width); const y = Math.floor(Math.random() * toile.height);
    const i = (y * toile.width + x) * 4;
    if (data[i + 3] < 200 || data[i] < 180) continue;
    ctx.lineWidth = 0.6 + Math.random() * 0.6;
    cristal(ctx, x / dpr + (Math.random() - 0.5) * taille * 0.1, y / dpr + (Math.random() - 0.5) * taille * 0.1, taille * (0.025 + Math.random() * 0.075));
    faits++;
  }
  return toile;
}

// Doigt chaud : plein au centre, bord fondu
function creerTampon() {
  const toile = document.createElement('canvas');
  toile.width = 128; toile.height = 128;
  const ctx = toile.getContext('2d');
  const d = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  d.addColorStop(0, '#000'); d.addColorStop(0.62, '#000'); d.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = d; ctx.fillRect(0, 0, 128, 128);
  return toile;
}

// ── Composant ───────────────────────────────────────────────────────────────
export default function VitreGivree({ nom, fondre, onToutDegivre, onFondue }) {
  const ref = useRef(null);
  const actions = useRef({});
  const rappels = useRef({});
  rappels.current = { onToutDegivre, onFondue };

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) { rappels.current.onFondue(); return undefined; }
    const tampon = creerTampon();
    let l; let h; let grille; let rayon; let main; let toileNom; let dpr;
    let image = 0; let debutNom = 0; let xNom = 0; let vivant = true;
    let minuterie = null; let fonte = null; let complet = false; let dernier = null;

    const effacer = (x0, y0, x1, y1, r) => {
      ctx.globalCompositeOperation = 'destination-out';
      const pas = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / (r * 0.3)));
      for (let i = 0; i <= pas; i++) {
        const x = x0 + ((x1 - x0) * i) / pas; const y = y0 + ((y1 - y0) * i) / pas;
        ctx.drawImage(tampon, x - r * 1.25, y - r * 1.25, r * 2.5, r * 2.5);
      }
      ctx.globalCompositeOperation = 'source-over';
    };
    const terminer = () => {
      if (!vivant) return;
      vivant = false; cancelAnimationFrame(image); clearTimeout(minuterie);
      rappels.current.onFondue();
    };
    const lancerFonte = () => {
      if (fonte) return;
      clearTimeout(minuterie);
      fonte = { debut: 0, gouttes: Array.from({ length: 14 }, () => ({ x: Math.random() * l, y: Math.random() * h * 0.5, v: 3 + Math.random() * 7, r: 5 + Math.random() * 13 })) };
      canvas.style.transition = `opacity ${DUREE_FONTE}ms ease-in`;
      canvas.style.opacity = '0'; canvas.style.pointerEvents = 'none';
      minuterie = setTimeout(terminer, DUREE_FONTE);
    };
    const passer = (x0, y0, x1, y1, r) => {
      if (fonte) return;
      effacer(x0, y0, x1, y1, r);
      gratter(grille, x0, y0, x1, y1, r);
      const part = partDegagee(grille);
      if (part >= SEUIL_COMPLET && !complet) { complet = true; rappels.current.onToutDegivre(); lancerFonte(); return; }
      if (part >= SEUIL_FONTE) { clearTimeout(minuterie); minuterie = setTimeout(lancerFonte, PAUSE_AVANT_FONTE); }
    };

    const preparer = () => {
      l = canvas.clientWidth || window.innerWidth; h = canvas.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(l * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      grille = creerGrille(l, h);
      rayon = Math.max(34, Math.min(l, h) * 0.075);
      main = { x: l / 2, y: h / 2 };
      peindreGivre(ctx, l, h);
      toileNom = peindreNom(nom, l, h, dpr);
      debutNom = 0; xNom = 0; dernier = null;
    };
    const animer = (t) => {
      if (!vivant) return;
      if (toileNom && xNom < canvas.width) {
        debutNom ||= t;
        const x = Math.min(canvas.width, Math.round((canvas.width * (t - debutNom)) / DUREE_NOM));
        if (x > xNom) {
          ctx.globalCompositeOperation = 'source-atop'; // seulement là où il reste du givre
          ctx.drawImage(toileNom, xNom, 0, x - xNom, canvas.height, xNom / dpr, 0, (x - xNom) / dpr, h);
          ctx.globalCompositeOperation = 'source-over';
          xNom = x;
        }
      }
      fonte?.gouttes.forEach(g => { const y = g.y + g.v; effacer(g.x, g.y, g.x, y, g.r); g.y = y; });
      if (fonte || xNom < canvas.width) image = requestAnimationFrame(animer);
      else image = 0;
    };
    const relancer = () => { if (!image) image = requestAnimationFrame(animer); };

    const point = (e) => { const b = canvas.getBoundingClientRect(); return { x: ((e.clientX - b.left) * l) / (b.width || l), y: ((e.clientY - b.top) * h) / (b.height || h) }; };
    const surPointeur = (e) => {
      const p = point(e);
      if (e.type === 'pointerdown') dernier = p;
      if (!dernier) { if (e.pointerType === 'mouse') dernier = p; return; } // la souris entre sur la vitre
      passer(dernier.x, dernier.y, p.x, p.y, rayon);
      dernier = e.pointerType === 'mouse' || e.type !== 'pointerup' ? p : null;
      if (fonte) relancer();
    };
    const oublier = () => { dernier = null; };
    const surTouche = (e) => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!d) return;
      e.preventDefault();
      const r = rayon * 1.5;
      const x = Math.max(0, Math.min(l, main.x + d[0] * r)); const y = Math.max(0, Math.min(h, main.y + d[1] * r));
      passer(main.x, main.y, x, y, r);
      main = { x, y };
    };
    let largeur = window.innerWidth;
    const surTaille = () => { // la barre d'adresse mobile change la hauteur : seule la largeur compte
      if (window.innerWidth === largeur || fonte) return;
      largeur = window.innerWidth; preparer(); relancer();
    };

    preparer();
    relancer();
    // La police d'époque peut arriver après la première peinture
    if (document.fonts?.load) {
      document.fonts.load('40px "Arnold Boecklin"', nom).then(() => {
        if (vivant && !fonte && grille.n === 0) { preparer(); relancer(); }
      }).catch(() => {});
    }
    actions.current.fondre = () => { lancerFonte(); relancer(); };
    // Le mouvement est suivi sur toute la fenêtre : passer sur un bouton n'interrompt pas le geste
    const surCanvas = { pointerdown: surPointeur, keydown: surTouche };
    const surFenetre = { pointermove: surPointeur, pointerup: surPointeur, pointercancel: oublier };
    Object.entries(surCanvas).forEach(([n, f]) => canvas.addEventListener(n, f));
    Object.entries(surFenetre).forEach(([n, f]) => window.addEventListener(n, f));
    document.documentElement.addEventListener('pointerleave', oublier);
    window.addEventListener('resize', surTaille);
    return () => {
      vivant = false; cancelAnimationFrame(image); clearTimeout(minuterie);
      Object.entries(surCanvas).forEach(([n, f]) => canvas.removeEventListener(n, f));
      Object.entries(surFenetre).forEach(([n, f]) => window.removeEventListener(n, f));
      document.documentElement.removeEventListener('pointerleave', oublier);
      window.removeEventListener('resize', surTaille);
    };
  }, [nom]);

  useEffect(() => { if (fondre) actions.current.fondre?.(); }, [fondre]);

  return <canvas ref={ref} className="noel-givre" tabIndex={0} role="img" aria-label="Vitre givrée. Frottez-la, ou utilisez les flèches du clavier." />;
}
