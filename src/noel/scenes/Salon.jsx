// Le Salon : cheminée, sapin aux bougies, portrait encadré et étrennes aux noms des personnages.
import React, { useState } from 'react';
import { Definitions, Flamme, Geste, place, Plan, PortraitHeros, TexteAjuste, Theatre, useFormat } from './commun';

const PLACES = {
  paysage: { l: 1600, h: 900, sol: 792, cheminee: [640, 794, 1], cadre: [640, 308, 1], sapin: [1130, 800, 1], fauteuil: [270, 812, 1], fenetre: [270, 330, 1], etrennes: [[930, 830, 1], [1075, 842, 1], [1330, 832, 1]], surprise: [1210, 846, 1] },
  portrait: { l: 900, h: 1600, sol: 1230, cheminee: [330, 1234, 1.15], cadre: [330, 640, 1.35], sapin: [625, 1262, 1.02], fauteuil: null, fenetre: null, etrennes: [[215, 1345, 1.15], [385, 1362, 1.15], [735, 1348, 1.15]], surprise: [560, 1372, 1.2] },
};
const BOUGIES = [[0, -505], [-52, -400], [58, -372], [-88, -282], [22, -262], [108, -210], [-118, -152], [6, -132], [140, -98]];
const COULEURS = ['#7d1531', '#1f4a3a', '#6b4a12'];

// Étages du sapin, aux bords festonnés
const etage = (haut, bas, demi) => {
  const n = 5; const pas = (demi * 2) / n;
  let d = `M0 ${haut}C${demi * 0.25} ${haut + (bas - haut) * 0.5} ${demi * 0.6} ${bas - 26} ${demi} ${bas}`;
  for (let i = 1; i <= n; i++) d += `Q${demi - pas * (i - 0.5)} ${bas - (i % 2 ? 26 : 20)} ${demi - pas * i} ${bas + (i % 2 && i < n ? 8 : 0)}`;
  return `${d}C${-demi * 0.6} ${bas - 26} ${-demi * 0.25} ${haut + (bas - haut) * 0.5} 0 ${haut}Z`;
};
export const SAPIN = [etage(-300, -58, 190), etage(-390, -160, 158), etage(-460, -262, 124), etage(-520, -350, 92), etage(-572, -432, 58)];

function Etrenne({ couleur, nom }) {
  return (
    <>
      <rect x="-60" y="-78" width="120" height="78" fill={couleur} stroke="#000" strokeOpacity="0.5" />
      <rect x="-66" y="-90" width="132" height="20" rx="2" fill={couleur} stroke="#000" strokeOpacity="0.6" />
      <rect x="-60" y="-70" width="120" height="70" fill="#000" opacity="0.22" />
      <path d="M0 -90V0" stroke="url(#noel-or)" strokeWidth="9" />
      <path d="M0 -90C-34 -122 -44 -92 0 -90C44 -92 34 -122 0 -90Z" fill="none" stroke="url(#noel-or)" strokeWidth="7" />
      {nom && (
        <g transform="translate(0 -36) rotate(-3)">
          <rect x="-54" y="-17" width="108" height="32" rx="3" fill="#faf0d2" stroke="#7a6220" />
          <TexteAjuste texte={nom} largeur={100} taille={24} y={7} fill="#2e2100" className="noel-main" />
        </g>
      )}
    </>
  );
}

export default function Salon({ heros, onTrouver }) {
  const format = useFormat();
  const p = PLACES[format];
  const [eteintes, setEteintes] = useState([]);
  const [secousses, setSecousses] = useState(0);
  const toutEteint = eteintes.length === BOUGIES.length;

  const souffler = (i) => {
    if (eteintes.includes(i)) return;
    const suite = [...eteintes, i];
    setEteintes(suite);
    if (suite.length === BOUGIES.length) onTrouver(1);
  };
  const secouer = () => {
    if (secousses >= 3) return;
    setSecousses(secousses + 1);
    if (secousses + 1 === 3) onTrouver(2);
  };

  return (
    <Theatre format={format}>
      <Definitions />
      <defs>
        <radialGradient id="salon-mur" cx={p.cheminee[0] / p.l} cy={(p.sol / p.h) * 0.72} r="0.75">
          <stop offset="0" stopColor="#ffc56b" /><stop offset="0.35" stopColor="#d9802f" /><stop offset="0.75" stopColor="#7a2f17" /><stop offset="1" stopColor="#34110f" />
        </radialGradient>
        <pattern id="salon-tenture" width="80" height="120" patternUnits="userSpaceOnUse">
          <path d="M40 10C60 34 60 52 40 74C20 52 20 34 40 10ZM40 74V110M40 92C54 88 60 100 56 110M40 92C26 88 20 100 24 110" fill="none" stroke="#4a160c" strokeOpacity="0.28" strokeWidth="3" />
        </pattern>
        <radialGradient id="salon-feu" cy="0.9"><stop offset="0" stopColor="#fff2b8" /><stop offset="0.4" stopColor="#ff9a2b" /><stop offset="1" stopColor="#7a1f08" /></radialGradient>
      </defs>
      <rect x="-100" y="-100" width={p.l + 200} height={p.h + 200} fill="url(#salon-mur)" />
      <rect x="-100" y="-100" width={p.l + 200} height={p.h + 200} fill="url(#salon-tenture)" />

      {p.fenetre && (
        <Plan profondeur={5}>
          <g transform={place(p.fenetre)}>
            <path d="M-110 190V-90C-110 -190 110 -190 110 -90V190Z" fill="#234a72" />
            <circle cx="44" cy="-70" r="30" fill="#f4ecc9" />
            <path d="M-110 190V130C-70 96 -30 122 0 112C40 98 80 130 110 116V190Z" fill="#dfeaf5" />
            <path d="M-110 190V-90C-110 -190 110 -190 110 -90V190ZM0 -164V190M-110 -70H110M-110 60H110" fill="none" stroke="#1d0b08" strokeWidth="13" />
            <path d="M-190 -196H190C176 -40 160 90 184 236C132 224 118 60 126 -110C60 -150 -60 -150 -126 -110C-118 60 -132 224 -184 236C-160 90 -176 -40 -190 -196Z" fill="#260a0e" />
          </g>
        </Plan>
      )}

      <Plan profondeur={8}>
        <g transform={place(p.cadre)}>
          <circle r="230" fill="url(#noel-lueur)" opacity="0.7" />
          <PortraitHeros src={heros.portraitMasque} l={196} h={250} id="salon-portrait" />
          <rect x="-105" y="-132" width="210" height="264" fill="none" stroke="url(#noel-or)" strokeWidth="18" />
          <rect x="-116" y="-143" width="232" height="286" fill="none" stroke="#3d2408" strokeWidth="5" />
          {/* Houx et ruban */}
          <g transform="translate(0 -146)">
            <path d="M0 0C-22 -26 -50 -20 -74 -2C-50 8 -22 14 0 0C22 -26 50 -20 74 -2C50 8 22 14 0 0Z" fill="#12301f" />
            <circle cx="-7" cy="1" r="8" fill="#b3162d" /><circle cx="8" cy="3" r="8" fill="#d42440" /><circle cx="1" cy="-9" r="8" fill="#c21d36" />
          </g>
        </g>
      </Plan>

      <Plan profondeur={12}>
        <rect x="-100" y={p.sol} width={p.l + 200} height={p.h} fill="#1c0907" />
        <g transform={place(p.cheminee)}>
          <path d="M-215 0V-300H-245V-336H245V-300H215V0H130V-120C130 -236 -130 -236 -130 -120V0Z" fill="#1d0a07" />
          <path d="M-130 0V-120C-130 -236 130 -236 130 -120V0Z" fill="url(#salon-feu)" />
          <g transform="translate(0 -22)">
            {[[-58, 2.6, 0], [0, 4.6, 0.4], [54, 3, 0.8], [-26, 3.4, 1.1], [30, 3.8, 0.2]].map(([x, t, r]) => <g key={x} transform={`translate(${x} 0)`}><Flamme taille={t} retard={r} /></g>)}
          </g>
          <path d="M-96 0C-100 -26 -70 -30 -56 -24L74 -34C98 -34 102 -4 92 0Z" fill="#1a0805" />
          <path d="M-130 0V-16H130V0M-86 0V-40M-43 0V-46M0 0V-50M43 0V-46M86 0V-40" fill="none" stroke="#120504" strokeWidth="7" />
          <path d="M-172 -270C-196 -200 -150 -150 -180 -60M172 -270C196 -200 150 -150 180 -60" fill="none" stroke="#6b2f16" strokeWidth="5" />
          {/* Guirlande, bas de laine et chandeliers */}
          <path d="M-235 -330C-170 -270 -80 -276 0 -318C80 -276 170 -270 235 -330" fill="none" stroke="#0f2a1c" strokeWidth="20" strokeLinecap="round" strokeDasharray="2 11" />
          <path d="M-235 -330C-170 -270 -80 -276 0 -318C80 -276 170 -270 235 -330" fill="none" stroke="#17402b" strokeWidth="9" />
          {[-188, 160].map(x => <path key={x} transform={`translate(${x} -292)`} d="M0 0H30V46C30 58 58 60 56 78C54 92 20 92 8 82C-2 74 0 60 0 46Z" fill="#5d1024" stroke="#f0e4c8" strokeWidth="2" />)}
          {[-205, 205].map((x, i) => <g key={x} transform={`translate(${x} -336)`}><path d="M-18 0H18L8 -10V-26H-8V-10Z" fill="#160705" /><rect x="-6" y="-66" width="12" height="42" fill="#f3e6c4" /><g transform="translate(0 -66)"><Flamme taille={1.1} retard={i * 0.5} /></g></g>)}
        </g>
      </Plan>

      {p.fauteuil && (
        <Plan profondeur={20}>
          <g transform={place(p.fauteuil)} fill="#150605">
            <path d="M-120 0L-112 -40V-150C-112 -300 -84 -330 -10 -330C62 -330 84 -290 88 -170L150 -168C172 -166 172 -132 156 -124L148 -40L156 0H136L128 -34H-90L-100 0Z" />
            <path d="M-6 -126C6 -160 60 -170 96 -146C112 -160 118 -166 122 -178C130 -170 134 -164 136 -158C150 -154 156 -140 146 -130C132 -118 20 -116 -6 -126Z" fill="#0a0202" />
          </g>
        </Plan>
      )}

      <Plan profondeur={18} className={toutEteint ? 'noel-sapin-feerique' : ''}>
        <g transform={place(p.sapin)}>
          <path d="M-46 0L-36 -56H36L46 0Z" fill="#5b2412" /><rect x="-12" y="-90" width="24" height="40" fill="#140705" />
          {SAPIN.map((d, i) => <path key={d} d={d} fill={['#071710', '#0a1f15', '#0d271b', '#103022', '#143a29'][i]} />)}
          {[[-60, -190], [70, -300], [-30, -340], [96, -150], [-130, -96], [50, -190], [-6, -210], [20, -430], [80, -60], [-60, -90]].map(([x, y], i) => (
            <circle key={`${x},${y}`} cx={x} cy={y} r="9" fill={i % 2 ? '#a3182f' : '#c99a35'} />
          ))}
          <path className="noel-etoile-sapin" transform="translate(0 -588)" d="M0 -34L9 -11L33 -10L14 5L21 28L0 15L-21 28L-14 5L-33 -10L-9 -11Z" fill="#ffd977" />
          {toutEteint && BOUGIES.map(([x, y], i) => <path key={x} className="noel-eclat" style={{ animationDelay: `${i * 0.13}s` }} transform={`translate(${x} ${y - 26})`} d="M0 -22L4 -4L22 0L4 4L0 22L-4 4L-22 0L-4 -4Z" fill="#cfe9ff" />)}
          {BOUGIES.map(([x, y], i) => {
            const eteinte = eteintes.includes(i);
            return (
              <g key={`${x},${y}`} transform={`translate(${x} ${y})`}>
                <Geste nom={eteinte ? `Bougie ${i + 1}, éteinte` : `Bougie ${i + 1}, à souffler`} onGeste={() => souffler(i)}>
                  <circle cy="-20" r="37" fill="transparent" />
                  <rect x="-4.5" y="-24" width="9" height="26" rx="2" fill="#f6ead0" /><path d="M-13 2H13L6 9H-6Z" fill="#c99a35" />
                  {eteinte
                    ? <path className="noel-fumee" d="M0 -28C-8 -42 8 -52 0 -68C-6 -80 4 -86 2 -96" fill="none" stroke="#d8d2c8" strokeWidth="3" />
                    : <g transform="translate(0 -24)"><Flamme taille={0.95} retard={i * 0.21} /></g>}
                </Geste>
              </g>
            );
          })}
        </g>
      </Plan>

      <Plan profondeur={28}>
        {p.etrennes.map((pos, i) => <g key={pos[0]} transform={place(pos)}><Etrenne couleur={COULEURS[i]} nom={heros.etrennes[i] || (i === 0 ? heros.nom : null)} /></g>)}
        <g transform={place(p.surprise)}>
          <Geste nom="Une étrenne qui bouge" onGeste={secouer}>
            <rect x="-62" y="-120" width="124" height="126" fill="transparent" />
            <g key={secousses} className={secousses >= 3 ? '' : secousses ? 'noel-secousse' : 'noel-fretille'}>
              {secousses >= 3 && (
                <g className="noel-surgit">
                  {/* Le chaton */}
                  <path d="M-34 -50C-40 -84 -36 -100 -32 -122L-14 -106C-6 -109 8 -109 16 -106L34 -122C38 -100 42 -84 36 -50Z" fill="#120606" />
                  <ellipse cx="-13" cy="-84" rx="6" ry="8" fill="#ffd45e" /><ellipse cx="15" cy="-84" rx="6" ry="8" fill="#ffd45e" />
                  <path d="M-13 -91V-77M15 -91V-77" stroke="#120606" strokeWidth="3" /><path d="M-3 -72H5L1 -67Z" fill="#d98a8a" />
                  <path d="M-22 -68L-46 -74M-22 -64L-46 -62M24 -68L48 -74M24 -64L48 -62" stroke="#cbb9a0" strokeWidth="1.5" />
                </g>
              )}
              <rect x="-46" y="-58" width="92" height="58" fill="#46336e" stroke="#000" strokeOpacity="0.5" />
              <path d="M0 -58V0" stroke="url(#noel-or)" strokeWidth="8" />
              <g className={secousses >= 3 ? 'noel-couvercle-ouvert' : ''}>
                <rect x="-52" y="-70" width="104" height="18" fill="#5a4390" stroke="#000" strokeOpacity="0.5" />
                <path d="M0 -70C-28 -98 -36 -72 0 -70C36 -72 28 -98 0 -70Z" fill="none" stroke="url(#noel-or)" strokeWidth="6" />
              </g>
            </g>
          </Geste>
        </g>
      </Plan>
      <rect className="noel-inerte" x="-100" y="-100" width={p.l + 200} height={p.h + 200} fill="url(#noel-ombre)" />
    </Theatre>
  );
}
