// La Nuit de neige : les toits de Paris, une fenêtre éclairée, un crieur de journaux.
import React, { useState } from 'react';
import { Definitions, Geste, Neige, place, Plan, PortraitHeros, TexteAjuste, Theatre, useFormat } from './commun';

const PLACES = {
  paysage: { l: 1600, h: 900, lune: [1230, 250, 1], eiffel: [330, 668, 1], loin: 660, milieu: 730, maison: [800, 900, 1], crieur: [330, 846, 1], sol: 836, filante: [[1050, 110], -620, 210], fixe: [500, 200] },
  portrait: { l: 900, h: 1600, lune: [650, 400, 0.95], eiffel: [180, 1010, 1.05], loin: 1010, milieu: 1090, maison: [600, 1420, 1.2], crieur: [205, 1450, 1.1], sol: 1410, filante: [[760, 270], -560, 230], fixe: [300, 380] },
};
// Hasard répétable : les toits ne changent pas d'un affichage à l'autre
const suiteDe = (graine) => () => { graine = (graine * 16807) % 2147483647; return graine / 2147483647; };
function toits(graine, largeur, base, haut) {
  const r = suiteDe(graine);
  let x = -80; let murs = ''; let neige = ''; const fenetres = [];
  while (x < largeur + 80) {
    const l = 90 + r() * 90; const h = haut * (0.55 + r() * 0.45); const t = base - h; const c = 30 + r() * 26;
    murs += `M${x} ${base + 900}V${t}L${x + 16} ${t - c}H${x + l - 16}L${x + l} ${t}V${base + 900}Z`;
    neige += `M${x + 14} ${t - c + 1}Q${x + l / 2} ${t - c - 9} ${x + l - 14} ${t - c + 1}Z`;
    const cx = x + 24 + r() * (l - 60);
    murs += `M${cx} ${t - c + 4}V${t - c - 26}H${cx + 24}V${t - c + 4}ZM${cx + 3} ${t - c - 24}V${t - c - 38}H${cx + 9}V${t - c - 24}ZM${cx + 14} ${t - c - 24}V${t - c - 38}H${cx + 20}V${t - c - 24}Z`;
    if (r() > 0.35) fenetres.push([x + l * 0.3, t + 22], [x + l * 0.62, t + 22]);
    x += l;
  }
  return { murs, neige, fenetres };
}
const LOIN = { paysage: toits(41, 1600, 660, 130), portrait: toits(41, 900, 1010, 150) };
export const MILIEU = { paysage: toits(97, 1600, 760, 150), portrait: toits(97, 900, 1120, 170) };
const ETOILES = (() => { const r = suiteDe(7); return Array.from({ length: 70 }, () => [r(), r() * 0.55, 0.8 + r() * 1.8]); })();

function Chat({ nom, regarde, onGeste, x, cote }) {
  // cote : -1 à gauche de la cheminée, 1 à droite. Fâché, il lui tourne le dos.
  return (
    <g transform={`translate(${x} 0)`}>
      <Geste nom={nom} onGeste={onGeste}>
        <rect x="-46" y="-104" width="92" height="110" fill="transparent" />
        <g className="noel-chat" style={{ transform: `scaleX(${regarde ? -cote : cote})` }} fill="#050a16">
          <path d="M-26 0C-34 -34 -14 -52 -4 -62C-8 -72 -6 -80 -6 -98L6 -86C12 -88 18 -88 24 -86L32 -98C36 -84 36 -70 26 -60C28 -38 26 -16 28 0Z" />
          <path className="noel-queue" d="M-22 -4C-56 -4 -52 -40 -40 -44" fill="none" stroke="#050a16" strokeWidth="9" strokeLinecap="round" />
          <circle cx="20" cy="-75" r="3.4" fill={regarde ? '#ffd45e' : '#7c93b8'} />
        </g>
      </Geste>
    </g>
  );
}

export default function NuitDeNeige({ heros, fixe, onTrouver }) {
  const format = useFormat();
  const p = PLACES[format];
  const [gauche, setGauche] = useState(false);
  const [droite, setDroite] = useState(false);
  const [attrapee, setAttrapee] = useState(false);
  const reconcilies = gauche && droite;

  const tourner = (cote) => {
    if (reconcilies) return;
    const g = cote < 0 ? !gauche : gauche; const d = cote > 0 ? !droite : droite;
    setGauche(g); setDroite(d);
    if (g && d) onTrouver(4);
  };
  const attraper = () => { setAttrapee(true); onTrouver(3); };
  const [depart, dx, dy] = p.filante;

  return (
    <>
      <Theatre format={format}>
        <Definitions />
        <defs>
          <linearGradient id="nuit-ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060d22" /><stop offset="0.4" stopColor="#16305a" /><stop offset="0.68" stopColor="#4d6d97" /><stop offset="0.82" stopColor="#d9a77a" /></linearGradient>
          <radialGradient id="nuit-halo"><stop offset="0.25" stopColor="#fff3cf" stopOpacity="0.75" /><stop offset="1" stopColor="#9fc0ea" stopOpacity="0" /></radialGradient>
          <linearGradient id="nuit-trainee"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#bfe0ff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect x="-100" y="-100" width={p.l + 200} height={p.h + 200} fill="url(#nuit-ciel)" />
        {ETOILES.map(([x, y, r]) => <circle key={x} className="noel-scintille" style={{ animationDelay: `${-x * 5}s` }} cx={x * p.l} cy={y * p.h} r={r} fill="#fff" />)}

        <Plan profondeur={4}>
          <g transform={place(p.lune)}>
            <circle r="270" fill="url(#nuit-halo)" /><circle r="112" fill="#fbf1cf" />
            <g fill="#e3d3a2" opacity="0.6"><circle cx="-34" cy="-26" r="22" /><circle cx="30" cy="24" r="30" /><circle cx="42" cy="-46" r="12" /><circle cx="-42" cy="44" r="14" /></g>
            <path d="M-300 58C-230 30 -190 52 -150 46C-90 20 -30 50 20 44C80 34 120 60 210 52C150 82 -220 88 -300 58Z" fill="#2b4a78" opacity="0.75" />
          </g>
        </Plan>
        <Plan profondeur={7}>
          <g transform={place(p.eiffel)} fill="#27446f">
            <path d="M-108 0C-66 -96 -46 -176 -34 -262H-24C-18 -340 -10 -410 -5 -470H5C10 -410 18 -340 24 -262H34C46 -176 66 -96 108 0H58C44 -48 -44 -48 -58 0Z" />
            <path d="M-72 -92H72V-80H-72ZM-42 -186H42V-176H-42ZM-14 -386H14V-378H-14ZM-2 -500H2V-468H-2Z" />
          </g>
          <circle className="noel-scintille" cx={p.eiffel[0]} cy={p.eiffel[1] - 498 * p.eiffel[2]} r="6" fill="#ffe08a" />
          <path d={LOIN[format].murs} fill="#22406b" /><path d={LOIN[format].neige} fill="#a9c1df" />
        </Plan>

        {!attrapee && (
          <g transform={`translate(${fixe ? p.fixe[0] : depart[0]} ${fixe ? p.fixe[1] : depart[1]})`}>
            <g className="noel-filante" style={{ '--dx': `${dx}px`, '--dy': `${dy}px` }}>
              <Geste nom="Une étoile filante, à attraper" onGeste={attraper}>
                <circle r="70" fill="transparent" />
                <path d="M0 -3L240 -86L4 5Z" fill="url(#nuit-trainee)" />
                <circle r="26" fill="url(#noel-lueur)" /><path d="M0 -17L4 -4L17 0L4 4L0 17L-4 4L-17 0L-4 -4Z" fill="#fffbe6" />
              </Geste>
            </g>
          </g>
        )}
        {attrapee && <g transform={place([...p.fixe, 1])}>{[...Array(9).keys()].map(i => <path key={i} className="noel-eclat" style={{ animationDelay: `${i * 0.08}s` }} transform={`rotate(${i * 40}) translate(${60 + (i % 3) * 26} 0)`} d="M0 -16L3 -3L16 0L3 3L0 16L-3 3L-16 0L-3 -3Z" fill="#ffe9a8" />)}</g>}

        <Plan profondeur={13}>
          <path d={MILIEU[format].murs} fill="#12264a" /><path d={MILIEU[format].neige} fill="#c9d9ec" />
          {MILIEU[format].fenetres.map(([x, y]) => <rect key={`${x},${y}`} x={x} y={y} width="13" height="20" fill="#0a1730" />)}
        </Plan>

        <Plan profondeur={20}>
          <g transform={place(p.maison)}>
            <path d="M-230 40V-430L-196 -520H196L230 -430V40Z" fill="#091226" />
            <path d="M-206 -518C-150 -540 -60 -530 0 -534C70 -538 160 -532 206 -518C190 -506 -190 -506 -206 -518Z" fill="#eaf2fb" />
            <path d="M-242 -432H242V-418H-242Z" fill="#16264a" /><path d="M-240 -434C-120 -446 120 -446 240 -434Z" fill="#eaf2fb" />
            {/* Cheminée et chats fâchés */}
            <path d="M-34 -524V-622H34V-524Z" fill="#0d1a36" /><path d="M-42 -622H42V-608H-42ZM-26 -622V-650H-8V-622ZM8 -622V-650H26V-622Z" fill="#16264a" />
            <path className="noel-fumee-lente" d="M17 -654C4 -682 34 -700 20 -730C10 -754 36 -768 30 -796" fill="none" stroke="#dfe8f5" strokeOpacity="0.55" strokeWidth="11" strokeLinecap="round" />
            <g transform="translate(0 -528)">
              <Chat nom="Un chat qui boude, à gauche" x={-104} cote={-1} regarde={gauche} onGeste={() => tourner(-1)} />
              <Chat nom="Un chat qui boude, à droite" x={104} cote={1} regarde={droite} onGeste={() => tourner(1)} />
              {reconcilies && <path className="noel-coeur" transform="translate(0 -150)" d="M0 26C-46 -6 -26 -36 0 -14C26 -36 46 -6 0 26Z" fill="#e0405e" />}
            </g>
            {/* La fenêtre éclairée */}
            <circle cy="-240" r="250" fill="url(#noel-lueur)" opacity="0.75" />
            <g transform="translate(0 -240)">
              <PortraitHeros src={heros.portraitMasque} l={200} h={256} id="nuit-portrait" />
              <path d="M-100 -128H100V128H-100Z" fill="none" stroke="#1c120a" strokeWidth="13" />
              <path d="M-100 -128C-60 -110 -74 0 -98 60V-128ZM100 -128C60 -110 74 0 98 60V-128Z" fill="#8d2436" opacity="0.92" />
              <path d="M-128 132H128V150H-128Z" fill="#16264a" /><path d="M-130 132C-80 114 80 114 130 132Z" fill="#f2f7fd" />
              <path d="M-120 150V196H120V150M-90 150V196M-60 150V196M-30 150V196M0 150V196M30 150V196M60 150V196M90 150V196" fill="none" stroke="#03070f" strokeWidth="5" />
            </g>
          </g>
        </Plan>

        <Plan profondeur={30}>
          <path d={`M-100 ${p.sol}C${p.l * 0.2} ${p.sol - 30} ${p.l * 0.35} ${p.sol + 18} ${p.l * 0.55} ${p.sol + 4}S${p.l * 0.85} ${p.sol - 26} ${p.l + 100} ${p.sol + 6}V${p.h + 100}H-100Z`} fill="#dbe7f4" />
          <g transform={place(p.crieur)}>
            <ellipse cx="10" cy="2" rx="86" ry="11" fill="#7d95b5" opacity="0.6" />
            {/* Le crieur de journaux */}
            <g fill="#040811">
              <path d="M-26 0L-20 -92H22L34 0H10L2 -62L-4 0Z" /><path d="M-34 -80C-38 -132 -30 -166 0 -168C32 -166 38 -130 34 -80Z" />
              <circle cx="4" cy="-190" r="25" /><path d="M-26 -200C-26 -226 34 -230 34 -200L48 -194C48 -190 40 -190 30 -192H-24Z" />
              <path d="M22 -156C52 -170 62 -204 66 -236L78 -232C78 -196 66 -160 34 -136Z" /><path d="M-30 -150C-56 -132 -54 -104 -40 -92L-28 -104C-36 -116 -28 -128 -20 -134Z" />
              <path d="M-66 -112H-22V-70H-66Z" fill="#cfc3a4" />
            </g>
            <g transform="translate(118 -262) rotate(4)" className="noel-journal">
              <rect x="-88" y="-68" width="176" height="136" fill="#f7eed6" stroke="#3a2c10" strokeWidth="2" />
              <text textAnchor="middle" y="-44" fontSize="16.5" fontWeight="bold" fill="#1d1505">LE PETIT HÉRITIER</text>
              <path d="M-80 -36H80M-80 -32H80" stroke="#1d1505" strokeWidth="1.4" />
              <text textAnchor="middle" y="-14" fontSize="13" fill="#4b0221">Édition de Noël 1899</text>
              <TexteAjuste texte={heros.nom} largeur={164} taille={34} y={18} fill="#1d1505" fontWeight="bold" />
              <text textAnchor="middle" y="37" fontSize="12" fill="#1d1505">fait la une de tout Paris</text>
              <path d="M-78 46H-8M-78 53H-8M-78 60H-24M8 46H78M8 53H78M8 60H60" stroke="#8b7c5c" strokeWidth="2" />
            </g>
          </g>
        </Plan>
        <rect className="noel-inerte" x="-100" y="-100" width={p.l + 200} height={p.h + 200} fill="url(#noel-ombre)" opacity="0.8" />
      </Theatre>
      {!fixe && <Neige nombre={format === 'portrait' ? 38 : 60} />}
    </>
  );
}
