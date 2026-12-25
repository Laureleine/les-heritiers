// Le Noël des Fées : un miroir dans la clairière révèle l'autre visage… sauf s'il doit rester secret.
import React, { useEffect, useState } from 'react';
import { Definitions, Flamme, Geste, place, Plan, PortraitHeros, Theatre, useFormat } from './commun';

const PLACES = {
  paysage: { l: 1600, h: 900, miroir: [800, 440, 1], sol: 780, bougies: [[540, 790, 1.1], [1060, 790, 1.1]], arbres: [[120, 860, 1.15], [1480, 860, 1.15]], fees: [[420, 300, 1], [1190, 260, 0.9], [1290, 520, 0.75], [330, 560, 0.7]], cachee: [1258, 742, 1], champignons: [[330, 800, 1], [1190, 812, 1.1], [1330, 800, 0.8]] },
  portrait: { l: 900, h: 1600, miroir: [450, 720, 1.3], sol: 1230, bougies: [[150, 1270, 1.05], [750, 1270, 1.05]], arbres: [[20, 1330, 1.55], [880, 1330, 1.55]], fees: [[230, 400, 1.1], [690, 370, 1], [740, 1080, 0.8], [150, 1010, 0.8]], cachee: [330, 1366, 1.25], champignons: [[250, 1420, 1.3], [620, 1430, 1.5], [760, 1400, 1]] },
};
const LUCIOLES = Array.from({ length: 26 }, (_, i) => [((i * 61) % 100) / 100, 0.15 + (((i * 37) % 70) / 100), 2 + (i % 4)]);

const Fee = ({ i }) => (
  <g className="noel-fee" style={{ animationDelay: `${-i * 1.3}s` }}>
    <circle r="60" fill="url(#noel-lueur)" opacity="0.55" />
    <g className="noel-ailes" fill="#d9fff0" fillOpacity="0.5" stroke="#f2ffe9" strokeOpacity="0.8"><path d="M0 -6C-40 -60 -74 -40 -50 -8C-66 6 -40 34 0 6Z" /><path d="M0 -6C40 -60 74 -40 50 -8C66 6 40 34 0 6Z" /></g>
    <path d="M0 -34A9 9 0 1 1 0.1 -34M-3 -17C-14 -2 -12 10 -20 28C-8 34 10 34 20 26C12 8 14 -2 4 -17ZM-4 28L-9 58L-3 30ZM5 28L12 54L9 27ZM-8 -8L-26 -20L-6 -14ZM8 -8L28 2L7 -13Z" fill="#06140f" transform="translate(0 2)" />
  </g>
);
const Champignon = () => (
  <g><path d="M-9 0C-6 -26 -7 -40 -5 -54H7C8 -38 8 -20 12 0Z" fill="#0b1f18" /><path d="M-48 -48C-40 -98 40 -98 50 -48C20 -40 -20 -40 -48 -48Z" fill="#0b1f18" /><g fill="#8ff0c0" opacity="0.75"><circle cx="-20" cy="-66" r="5" /><circle cx="8" cy="-76" r="6" /><circle cx="28" cy="-60" r="4" /></g></g>
);

export default function NoelDesFees({ heros, fixe, ouverte, onTrouver }) {
  const format = useFormat();
  const p = PLACES[format];
  const [revele, setRevele] = useState(false);
  const [coups, setCoups] = useState(0);
  const [debusquee, setDebusquee] = useState(false);

  // Les bougies vacillent, puis le miroir parle
  useEffect(() => {
    if (!ouverte) return undefined;
    const t = setTimeout(() => setRevele(true), fixe ? 0 : 3200);
    return () => clearTimeout(t);
  }, [ouverte, fixe]);

  const frapper = () => {
    if (coups >= 3) return;
    setCoups(coups + 1);
    if (coups + 1 === 3) onTrouver(5);
  };
  const debusquer = () => { setDebusquee(true); onTrouver(6); };
  const montre = revele && !heros.trouble;

  const arbres = p.arbres.map((pos, i) => (
    <g key={pos[0]} transform={place(pos)}><g transform={`scale(${i ? -1 : 1} 1)`} fill="none" stroke="#040d0b" strokeLinecap="round">
      <path d="M-60 60C-30 -120 -90 -300 -30 -480C10 -600 90 -640 170 -720" strokeWidth="74" /><path d="M-40 -420C60 -470 150 -520 330 -500C390 -494 420 -520 440 -548" strokeWidth="26" /><path d="M150 -510C190 -560 250 -590 330 -600M-20 -520C60 -640 200 -680 380 -690C440 -694 470 -720 500 -740" strokeWidth="15" /><path d="M250 -502C280 -460 300 -440 340 -436M330 -690C360 -650 390 -640 430 -640" strokeWidth="8" />
      <path d="M200 -510V-430M296 -504V-400M380 -694V-600M100 -470V-410" stroke="#0a2a20" strokeWidth="4" />
      {[[200, -424], [296, -394], [380, -594], [100, -404]].map(([x, y], j) => <g key={x} transform={`translate(${x} ${y})`} stroke="none"><circle r="26" fill="url(#noel-lueur)" className="noel-lueur" style={{ animationDelay: `${j * 0.4}s` }} /><circle r="8" fill="#ffe7a0" /></g>)}
    </g></g>
  ));

  return (
    <Theatre format={format}>
      <Definitions />
      <defs>
        <radialGradient id="fees-fond" cx="0.5" cy={p.miroir[1] / p.h} r="0.78"><stop offset="0" stopColor="#f4e9a6" /><stop offset="0.22" stopColor="#8fcf8d" /><stop offset="0.5" stopColor="#237060" /><stop offset="0.8" stopColor="#15304a" /><stop offset="1" stopColor="#0b0f26" /></radialGradient>
        <radialGradient id="fees-brume"><stop offset="0" stopColor="#eef5ff" stopOpacity="0.95" /><stop offset="1" stopColor="#a9b9e0" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x="-100" y="-100" width={p.l + 200} height={p.h + 200} fill="url(#fees-fond)" />

      <Plan profondeur={5}>
        {[...Array(9).keys()].map(i => {
          const x = (i / 8) * p.l; const larg = 16 + ((i * 7) % 4) * 7;
          return <path key={i} d={`M${x - larg} ${p.h + 100}C${x - larg * 0.3} ${p.h * 0.6} ${x + larg} ${p.h * 0.3} ${x - 10} -100H${x + 22}C${x + larg * 2} ${p.h * 0.3} ${x + larg * 0.8} ${p.h * 0.6} ${x + larg * 1.6} ${p.h + 100}Z`} fill="#174f4a" opacity="0.5" />;
        })}
      </Plan>
      <Plan profondeur={9}>{p.fees.map((pos, i) => <g key={pos[0]} transform={place(pos)}><Fee i={i} /></g>)}</Plan>

      {/* Sur téléphone, les branches passent derrière le miroir */}
      {format === 'portrait' && <Plan profondeur={10}>{arbres}</Plan>}
      <Plan profondeur={12}>
        <g transform={place(p.miroir)}>
          <circle r="330" fill="url(#noel-lueur)" opacity="0.6" className="noel-lueur" />
          <Geste nom="Le miroir enchanté" onGeste={frapper}>
            <ellipse rx="150" ry="200" fill="#0c1f2a" />
            <g className={revele ? 'noel-vacille' : ''}>
              <PortraitHeros src={heros.portraitMasque} l={280} h={380} id="fees-masque" ovale />
              {montre && (
                <g className="noel-miroir-revele">
                  {heros.portraitDemasque
                    ? <PortraitHeros src={heros.portraitDemasque} l={280} h={380} id="fees-demasque" ovale />
                    : <><ellipse rx="140" ry="190" fill="#1c5a4b" /><g transform="translate(0 20) scale(2.7)"><Fee i={0} /></g></>}
                </g>
              )}
              {heros.trouble && (
                <g className="noel-trouble" clipPath="url(#fees-masque)">
                  <rect x="-140" y="-190" width="280" height="380" fill="#8fa3cf" opacity="0.62" />
                  {[[-60, -90, 130], [70, -20, 150], [-50, 80, 140], [60, 130, 120]].map(([x, y, r], i) => <circle key={y} className="noel-brume" style={{ animationDelay: `${-i * 2}s` }} cx={x} cy={y} r={r} fill="url(#fees-brume)" />)}
                </g>
              )}
            </g>
            <path d="M-96 -96C-60 -150 0 -166 40 -160C-20 -130 -70 -70 -84 0C-104 -30 -108 -66 -96 -96Z" fill="#fff" opacity="0.16" />
            {coups > 0 && <g key={coups}>{[0, 1, 2].slice(0, coups).map(i => <ellipse key={i} className="noel-onde" style={{ animationDelay: `${i * 0.16}s` }} rx="140" ry="190" fill="none" stroke="#fff6cf" strokeWidth="5" />)}</g>}
            {/* Cadre aux lianes dorées */}
            <ellipse rx="148" ry="198" fill="none" stroke="url(#noel-or)" strokeWidth="20" />
            <path d="M0 -206C-40 -264 -96 -250 -84 -212C-76 -190 -44 -206 -58 -222M0 -206C40 -264 96 -250 84 -212C76 -190 44 -206 58 -222M0 206C-46 250 -110 236 -98 200C-90 180 -58 196 -72 210M0 206C46 250 110 236 98 200C90 180 58 196 72 210M-156 -20C-196 -60 -196 20 -156 30M156 -20C196 -60 196 20 156 30" fill="none" stroke="url(#noel-or)" strokeWidth="9" strokeLinecap="round" />
            <path d="M0 -262L9 -232L38 -230L15 -212L23 -184L0 -201L-23 -184L-15 -212L-38 -230L-9 -232Z" fill="#ffe9a0" className="noel-etoile-sapin" />
          </Geste>
          {heros.trouble && revele && <text className="noel-main" y="262" textAnchor="middle" fontSize="27" fill="#fff7dc">Le miroir se trouble… il garde votre secret.</text>}
          {montre && coups < 3 && <text className="noel-main" y="262" textAnchor="middle" fontSize="27" fill="#fff7dc">Voilà comment les fées vous voient.</text>}
          {coups >= 3 && <text className="noel-main" y={revele ? 298 : 262} textAnchor="middle" fontSize="27" fill="#ffe9a0">« Entrez, entrez ! » répond une voix.</text>}
        </g>
      </Plan>

      <Plan profondeur={20}>
        <path d={`M-100 ${p.sol + 30}C${p.l * 0.25} ${p.sol - 26} ${p.l * 0.4} ${p.sol + 26} ${p.l * 0.6} ${p.sol + 10}S${p.l * 0.9} ${p.sol - 10} ${p.l + 100} ${p.sol + 26}V${p.h + 100}H-100Z`} fill="#071812" />
        {p.bougies.map((pos, i) => (
          <g key={pos[0]} transform={place(pos)}>
            <path d="M-34 0H34L14 -14V-92C40 -96 52 -112 54 -134H46C42 -112 30 -106 7 -106V-134H-7V-106C-30 -106 -42 -112 -46 -134H-54C-52 -112 -40 -96 -14 -92V-14Z" fill="#081510" />
            {[-50, 0, 50].map((x, j) => <g key={x} transform={`translate(${x} -134)`}><rect x="-6" y="-44" width="12" height="44" fill="#f5edd0" /><g transform="translate(0 -44)" className={revele ? 'noel-vacille-fort' : ''}><Flamme taille={1.25} retard={(i + j) * 0.3} /></g></g>)}
          </g>
        ))}
        {p.champignons.map(pos => <g key={pos[0]} transform={place(pos)}><Champignon /></g>)}
      </Plan>

      <Plan profondeur={30}>
        {format === 'paysage' && arbres}
        {/* La fée qui retient son souffle, derrière les fougères */}
        <g transform={place(p.cachee)}>
          <Geste nom="Une ombre dans les fougères" onGeste={debusquer} className={debusquee ? 'noel-envol' : ''}>
            <circle cy="-24" r="52" fill="transparent" />
            {debusquee ? <g transform="translate(0 -30)"><Fee i={0} /></g> : (
              <g><circle cy="-34" r="16" fill="#0e3328" /><path d="M-15 -36C-40 -66 -46 -36 -14 -26M15 -36C40 -66 46 -36 14 -26" fill="#2b7a62" fillOpacity="0.55" /><g className="noel-clin"><circle cx="-6" cy="-36" r="3.2" fill="#fff2a8" /><circle cx="6" cy="-36" r="3.2" fill="#fff2a8" /></g></g>
            )}
          </Geste>
          <g className="noel-inerte" fill="none" stroke="#040d0b" strokeWidth="6" strokeLinecap="round">{[-64, -38, -14, 14, 40, 66].map((x, i) => <path key={x} d={`M${x * 0.35} 22C${x * 0.7} -8 ${x} ${-20 - (i % 3) * 8} ${x * 1.35} ${-14 - (i % 2) * 14}`} strokeDasharray="1 8" strokeWidth="13" />)}{[-64, -38, -14, 14, 40, 66].map((x, i) => <path key={x} d={`M${x * 0.35} 22C${x * 0.7} -8 ${x} ${-20 - (i % 3) * 8} ${x * 1.35} ${-14 - (i % 2) * 14}`} />)}</g>
        </g>
      </Plan>
      <g className="noel-inerte">{LUCIOLES.map(([x, y, r], i) => <circle key={i} className="noel-luciole" style={{ animationDelay: `${-i * 0.7}s` }} cx={x * p.l} cy={y * p.h} r={r} fill="#f6ffb8" />)}</g>
      <rect className="noel-inerte" x="-100" y="-100" width={p.l + 200} height={p.h + 200} fill="url(#noel-ombre)" />
    </Theatre>
  );
}
