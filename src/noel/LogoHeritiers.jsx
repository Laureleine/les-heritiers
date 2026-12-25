// Le logo de l'en-tête. En saison, le douzième coup sonne la douzième heure.
import React, { useRef } from 'react';
import { useNoel } from './NoelContext';

export default function LogoHeritiers({ onAccueil }) {
  const { trouver } = useNoel();
  const coups = useRef(0);
  const toucher = () => {
    coups.current += 1;
    if (coups.current === 12) trouver(12);
    onAccueil();
  };
  return (
    <button type="button" onClick={toucher} title="Retour à l'accueil" aria-label="Retour à l'accueil" className="hover:opacity-90 transition-opacity">
      <img src="/assets/logo/logo-heritiers-soustitre.png" alt="Les Héritiers — Aventures féeriques à la Belle Époque" className="h-20" />
    </button>
  );
}
