// Noël 1899, chargé à part de l'appli : ouverture, décor, horloge et annonces.
import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useGameDataContext } from '../context/GameDataContext';
import { useNoel } from './NoelContext';
import { choisirPersonnage, choisirScene, ecrireLocal, lireLocal, preparerHeros } from './reglesNoel';
import { chargerPersonnages } from './personnages';
import OuvertureNoel from './OuvertureNoel';
import DecorNoel from './DecorNoel';
import HorlogeNoel from './HorlogeNoel';
import './noel.css';

// À la moindre panne, la fête disparaît et l'appli continue
export class BarriereNoel extends React.Component {
  state = { panne: false };
  static getDerivedStateFromError() { return { panne: true }; }
  componentDidCatch(erreur) { console.warn('[Noël] fête interrompue :', erreur); }
  render() { return this.state.panne ? null : this.props.children; }
}

function AnnonceNoel() {
  const { annonce } = useNoel();
  const [visible, setVisible] = useState(null);
  useEffect(() => {
    if (!annonce) return undefined;
    setVisible(annonce);
    const t = setTimeout(() => setVisible(null), 5000);
    return () => clearTimeout(t);
  }, [annonce]);
  return createPortal(
    <div role="status" className="noel-annonces">
      {visible && (
        <p key={visible.heure} className="noel-annonce">
          <span aria-hidden="true">🕛</span> Un coup de minuit retentit ! <strong>{visible.total} sur 12</strong>
        </p>
      )}
    </div>,
    document.body,
  );
}

function Fete({ userProfile }) {
  const { gameData } = useGameDataContext();
  const { sceneRevue, revoirScene, sceneCourante, setSceneCourante } = useNoel();
  const userId = userProfile.id;
  const pseudo = userProfile.profile?.username;
  const [ouverture, setOuverture] = useState(null); // { heros, scene, sansGivre }

  const preparer = useCallback(async (avancer) => {
    const persos = await chargerPersonnages(userId);
    const cle = `noel_perso_${userId}`;
    const prochain = lireLocal(cle, 0);
    // En revoyant une scène, on garde le personnage de l'ouverture
    const { perso, index } = choisirPersonnage(persos, avancer ? prochain : Math.max(0, (prochain || persos.length) - 1));
    if (avancer) ecrireLocal(cle, index);
    return preparerHeros(perso, pseudo, gameData?.fairyData, persos);
  }, [userId, pseudo, gameData?.fairyData]);

  // Une ouverture par session d'onglet et par compte
  useEffect(() => {
    const deja = lireLocal('noel_ouverture', null, 'sessionStorage');
    if (deja?.userId === userId) { setSceneCourante(deja.scene); return undefined; }
    let annule = false;
    preparer(true).then(heros => {
      if (annule) return;
      const { scene, etat } = choisirScene(lireLocal(`noel_scenes_${userId}`, null));
      ecrireLocal(`noel_scenes_${userId}`, etat);
      ecrireLocal('noel_ouverture', { userId, scene }, 'sessionStorage');
      setSceneCourante(scene);
      setOuverture({ heros, scene, sansGivre: false });
    });
    return () => { annule = true; };
  }, [userId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!sceneRevue) return undefined;
    let annule = false;
    preparer(false).then(heros => { if (!annule) setOuverture({ heros, scene: sceneRevue.scene, sansGivre: !sceneRevue.givre }); });
    return () => { annule = true; };
  }, [sceneRevue]); // eslint-disable-line react-hooks/exhaustive-deps

  const fermer = useCallback(() => { setOuverture(null); revoirScene(null); }, [revoirScene]);

  return (
    <>
      <DecorNoel scene={sceneCourante} />
      <HorlogeNoel userProfile={userProfile} />
      {ouverture && <BarriereNoel><OuvertureNoel {...ouverture} onFin={fermer} /></BarriereNoel>}
      <AnnonceNoel />
    </>
  );
}

export default function Noel({ userProfile }) {
  const { actif } = useNoel();
  return actif ? <BarriereNoel><Fete userProfile={userProfile} /></BarriereNoel> : null;
}
