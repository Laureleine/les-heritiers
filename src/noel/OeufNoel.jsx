// Un easter egg posé dans l'appli : invisible hors saison, sonne son heure après assez de touches.
import React, { useState } from 'react';
import { useNoel } from './NoelContext';
import './noel.css';

export default function OeufNoel({ heure, touches = 1, nom, className = '', style, disparait = false, children }) {
  const { actif, trouvees, trouver } = useNoel();
  const [compte, setCompte] = useState(0);
  if (!actif || (disparait && trouvees.includes(heure))) return null;

  const toucher = () => {
    setCompte(compte + 1);
    if (compte + 1 === touches) trouver(heure);
  };
  return (
    <button type="button" aria-label={nom} title={nom} onClick={toucher} className={`noel-oeuf ${className}`} style={style}>
      <span key={compte} className={compte ? 'noel-oeuf-touche' : ''}>{children}</span>
    </button>
  );
}

export const BonnetNoel = () => (
  <svg viewBox="0 0 48 40" width="36" height="30" aria-hidden="true">
    <path d="M7 30C8 12 22 2 40 12C36 12 34 15 35 30Z" fill="#a3182f" /><rect x="4" y="27" width="35" height="9" rx="4.5" fill="#fdfaf2" stroke="#d8cdb0" /><circle cx="41" cy="14" r="5.5" fill="#fdfaf2" stroke="#d8cdb0" />
  </svg>
);
export const HouxNoel = () => (
  <svg viewBox="0 0 80 50" width="64" height="40" aria-hidden="true">
    <path d="M38 28C30 12 22 18 18 8C14 16 6 12 2 22C8 24 6 32 14 32C20 40 30 36 38 28ZM42 28C50 12 58 18 62 8C66 16 74 12 78 22C72 24 74 32 66 32C60 40 50 36 42 28Z" fill="#1d6b3f" stroke="#0c3a20" />
    <circle cx="35" cy="30" r="6" fill="#c21d36" /><circle cx="45" cy="30" r="6" fill="#d42440" /><circle cx="40" cy="38" r="6" fill="#b3162d" />
  </svg>
);
