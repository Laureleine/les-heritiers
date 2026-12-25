// La chasse aux douze coups de minuit. Hors saison ou décor coupé : actif = false, plus rien ne s'affiche.
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { supabase } from '../config/supabase';
import { showInAppNotification } from '../utils/SystemeServices';
import { ecrireLocal, estSaisonNoel, estTempsDuPodium, lireLocal } from './reglesNoel';

const rien = () => {};
const INERTE = {
  saison: false, actif: false, trouvees: [], trouver: rien, annonce: null, cadeauxGagnes: false, fermerCadeaux: rien,
  sceneRevue: null, revoirScene: rien, sceneCourante: null, setSceneCourante: rien, decorVisible: false, setDecorVisible: rien,
  pixieMasquee: false,
};
const NoelContext = createContext(INERTE);
export const useNoel = () => useContext(NoelContext);

const trier = (heures) => [...new Set(heures)].sort((a, b) => a - b);

export function NoelProvider({ userProfile, refreshUserProfile, children }) {
  const userId = userProfile?.id;
  const pixieMasquee = userProfile?.profile?.show_pixie === false;
  const [saison] = useState(() => estSaisonNoel());
  const [decorVisible, setDecor] = useState(() => lireLocal('noel_decor', true) !== false);
  const actif = saison && decorVisible && Boolean(userId);

  const cleFile = `noel_file_${userId}`;
  const [trouvees, setTrouvees] = useState([]);
  const trouveesRef = useRef(new Set());
  const [annonce, setAnnonce] = useState(null);
  const [cadeauxGagnes, setCadeauxGagnes] = useState(false);
  const [sceneRevue, revoirScene] = useState(null); // { scene, givre }
  const [sceneCourante, setSceneCourante] = useState(null);

  // Dernières valeurs, pour que trouver() reste stable
  const contexte = useRef({});
  contexte.current = { refreshUserProfile, pixieMasquee };

  const ajouter = useCallback((heures) => {
    heures.forEach(h => trouveesRef.current.add(h));
    setTrouvees(trier(trouveesRef.current));
  }, []);

  const envoyer = useCallback(async (heure) => {
    let reponse;
    try {
      reponse = await supabase.rpc('noel_trouver', { p_heure: heure });
    } catch (error) {
      reponse = { error };
    }
    const file = lireLocal(cleFile, []);
    if (reponse.error) {
      ecrireLocal(cleFile, trier([...file, heure]));
      return false;
    }
    ecrireLocal(cleFile, file.filter(h => h !== heure));
    if (reponse.data?.titre_gagne) {
      setCadeauxGagnes(true);
      contexte.current.refreshUserProfile?.();
      if (contexte.current.pixieMasquee) {
        showInAppNotification('Les douze coups ont sonné ! Le titre « Minuit, 1899 » est à vous.', 'success', 10000);
      }
    }
    return true;
  }, [cleFile]);

  useEffect(() => {
    if (!saison || !userId) return undefined;
    let annule = false;
    const vider = async () => {
      for (const heure of lireLocal(cleFile, [])) {
        if (annule || !(await envoyer(heure))) return;
      }
    };
    trouveesRef.current = new Set();
    ajouter(lireLocal(cleFile, []));
    (async () => {
      try {
        const { data } = await supabase.from('noel_trouvailles').select('heure').eq('user_id', userId);
        if (!annule && data) ajouter(data.map(l => l.heure));
      } catch { /* hors ligne : on garde ce qu'on a */ }
      if (!annule) vider();
    })();
    window.addEventListener('online', vider);
    return () => { annule = true; window.removeEventListener('online', vider); };
  }, [saison, userId, cleFile, ajouter, envoyer]);

  // La fête finie, la première visite de janvier remet les titres du podium (la base ne le fait qu'une fois)
  useEffect(() => {
    if (!userId || !estTempsDuPodium() || lireLocal('noel_podium_1899', false)) return;
    (async () => {
      try {
        const { data, error } = await supabase.rpc('noel_podium');
        if (error) return;
        ecrireLocal('noel_podium_1899', true);
        if (data) contexte.current.refreshUserProfile?.();
      } catch { /* hors ligne : ce sera à la prochaine visite */ }
    })();
  }, [userId]);

  const trouver = useCallback((heure) => {
    if (!actif || trouveesRef.current.has(heure)) return;
    ajouter([heure]);
    setAnnonce({ heure, total: trouveesRef.current.size });
    envoyer(heure);
  }, [actif, ajouter, envoyer]);

  const setDecorVisible = useCallback((visible) => {
    setDecor(visible);
    ecrireLocal('noel_decor', visible);
  }, []);
  const fermerCadeaux = useCallback(() => setCadeauxGagnes(false), []);

  const valeur = useMemo(() => ({
    saison, actif, trouvees, trouver, annonce, cadeauxGagnes, fermerCadeaux, sceneRevue, revoirScene,
    sceneCourante, setSceneCourante, decorVisible, setDecorVisible, pixieMasquee,
  }), [saison, actif, trouvees, trouver, annonce, cadeauxGagnes, fermerCadeaux, sceneRevue, sceneCourante, decorVisible, setDecorVisible, pixieMasquee]);

  return <NoelContext.Provider value={valeur}>{children}</NoelContext.Provider>;
}
