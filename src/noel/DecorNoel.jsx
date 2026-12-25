// Décor discret assorti à la scène, derrière l'appli. Ne gêne ni la lecture ni les clics.
import React from 'react';
import { Neige } from './scenes/commun';
import { MILIEU } from './scenes/NuitDeNeige';
import { SAPIN } from './scenes/Salon';

const FONDS = {
  salon: (
    <>
      {[[150, 1], [390, 0.6], [1220, 0.7], [1450, 1.1]].map(([x, k]) => <g key={x} transform={`translate(${x} 900) scale(${k})`}>{SAPIN.map(d => <path key={d} d={d} />)}</g>)}
    </>
  ),
  nuit: <path d={MILIEU.paysage.murs} transform="translate(0 40)" />,
  fees: (
    <g fill="none" stroke="currentColor" strokeLinecap="round">
      {[1, -1].map(s => <g key={s} transform={s > 0 ? undefined : 'translate(1600 0) scale(-1 1)'}><path d="M20 940C60 760 -20 600 40 440" strokeWidth="70" /><path d="M40 560C140 500 240 480 400 490" strokeWidth="22" /><path d="M200 494C240 440 300 410 380 400M260 484C290 540 320 550 370 552" strokeWidth="11" /></g>)}
    </g>
  ),
};

export default function DecorNoel({ scene }) {
  return (
    <div className="noel-decor" aria-hidden="true">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" fill="currentColor">{FONDS[scene] || FONDS.nuit}</svg>
      <Neige nombre={18} />
    </div>
  );
}
