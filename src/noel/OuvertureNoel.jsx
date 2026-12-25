// L'ouverture : la vitre givrée, puis l'une des trois scènes, au nom du joueur.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNoel } from './NoelContext';
import VitreGivree from './VitreGivree';
import Salon from './scenes/Salon';
import NuitDeNeige from './scenes/NuitDeNeige';
import NoelDesFees from './scenes/NoelDesFees';
import './noel.css';

const SCENES = {
  salon: { Scene: Salon, avant: 'Joyeux Noël, ', apres: '', suite: 'On vous attendait au coin du feu.' },
  nuit: { Scene: NuitDeNeige, avant: 'Paris s’endort, ', apres: ' veille encore.', suite: 'Joyeux Noël 1899.' },
  fees: { Scene: NoelDesFees, avant: 'Les fées murmurent votre nom, ', apres: '', suite: 'Joyeux Noël 1899.' },
};
export const animationsReduites = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);

export default function OuvertureNoel({ heros, scene, sansGivre = false, onFin }) {
  const { trouver } = useNoel();
  const [fixe] = useState(animationsReduites);
  const [phase, setPhase] = useState(sansGivre || fixe ? 'scene' : 'givre');
  const [fondre, setFondre] = useState(false);
  const cadre = useRef(null);
  const principal = useRef(null);
  const { Scene, avant, apres, suite } = SCENES[scene];
  const ouverte = phase === 'scene';

  // L'appli attend derrière la vitre
  useEffect(() => {
    const racine = document.getElementById('root');
    const focusAvant = document.activeElement;
    racine?.setAttribute('inert', '');
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      racine?.removeAttribute('inert');
      document.body.style.overflow = overflow;
      focusAvant?.focus?.();
    };
  }, []);
  useEffect(() => { principal.current?.focus({ preventScroll: true }); }, [phase]);
  useEffect(() => {
    const surTouche = (e) => { if (e.key === 'Escape') onFin(); };
    document.addEventListener('keydown', surTouche);
    return () => document.removeEventListener('keydown', surTouche);
  }, [onFin]);

  const surFonte = useCallback(() => setPhase('scene'), []);
  const surToutDegivre = useCallback(() => trouver(7), [trouver]);
  const parallaxe = (e) => {
    if (fixe) return;
    cadre.current?.style.setProperty('--px', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
    cadre.current?.style.setProperty('--py', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
  };

  return createPortal(
    <div className={`noel-ouverture ${ouverte ? 'noel-ouverte' : ''} ${fixe ? 'noel-fixe' : ''}`} role="dialog" aria-modal="true" aria-label="Noël 1899" onPointerMove={parallaxe}>
      <div ref={cadre} className="noel-cadre" inert={!ouverte}>
        <Scene heros={heros} fixe={fixe} ouverte={ouverte} onTrouver={trouver} />
      </div>
      {!ouverte && <VitreGivree nom={heros.nom} fondre={fondre} onToutDegivre={surToutDegivre} onFondue={surFonte} />}

      {ouverte ? (
        <div className="noel-legende">
          <h2>{avant}<strong>{heros.nom}</strong>{apres}</h2>
          <p>{heros.typeFee ? `${heros.typeFee} · ${suite}` : suite}</p>
        </div>
      ) : <h2 className="sr-only">{heros.nom}, votre nom est écrit dans le givre</h2>}

      {!ouverte && <button type="button" className="noel-passer" onClick={onFin}>Passer</button>}
      <div className="noel-actions">
        {ouverte ? (
          <>
            {fixe && !sansGivre && <button type="button" className="noel-bouton-discret" onClick={() => trouver(7)}>Essuyer la vitre</button>}
            <button ref={principal} type="button" className="noel-bouton" onClick={onFin}>Entrer</button>
          </>
        ) : (
          <>
            <p className="noel-consigne">Frottez la vitre…</p>
            <button ref={principal} type="button" className="noel-bouton-discret" onClick={() => setFondre(true)}>Dégivrer</button>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
