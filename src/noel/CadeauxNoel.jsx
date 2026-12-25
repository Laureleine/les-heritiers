// Les cadeaux de qui a fait sonner les douze coups. Gardés toute l'année.
import React, { useEffect, useState } from 'react';
import { useUserContext } from '../context/UserContext';
import { chargerPersonnages } from './personnages';
import { dessinerCarte } from './carteVoeux';

const enNomDeFichier = (nom) => nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'heritier';

export default function CadeauxNoel() {
  const { userProfile } = useUserContext();
  const pseudo = userProfile?.profile?.username || 'Héritier';
  const [persos, setPersos] = useState(null);
  const [choix, setChoix] = useState(0);
  const [carte, setCarte] = useState(null);
  const [erreur, setErreur] = useState(false);

  useEffect(() => { chargerPersonnages(userProfile?.id).then(setPersos); }, [userProfile?.id]);

  const perso = persos?.[choix];
  const nom = perso?.nom || pseudo;
  useEffect(() => {
    if (!persos) return undefined;
    let adresse = null; let annule = false;
    setCarte(null); setErreur(false);
    dessinerCarte({ nom, portraitMasque: perso?.portrait_masked_url })
      .then(blob => { if (!annule) { adresse = URL.createObjectURL(blob); setCarte(adresse); } })
      .catch(() => { if (!annule) setErreur(true); });
    return () => { annule = true; if (adresse) URL.revokeObjectURL(adresse); };
  }, [persos, perso, nom]);

  return (
    <section aria-label="Cadeaux de Noël 1899" className="bg-lh-nuit text-lh-parchemin border-2 border-lh-or rounded-xl p-5 font-serif">
      <h3 className="text-lg font-bold text-lh-or-clair mb-2">🎁 Vos étrennes de Noël 1899</h3>
      <ul className="text-sm space-y-1 mb-4">
        <li>Le titre <strong>« Minuit, 1899 »</strong>, à porter dans vos préférences.</li>
        <li>Les dés <strong>« Givre et Or »</strong>, à choisir dans vos préférences.</li>
        <li>Votre <strong>carte de vœux</strong>, à envoyer à qui vous voudrez.</li>
      </ul>
      {persos?.length > 1 && (
        <label className="block text-sm mb-3">
          Au nom de
          <select value={choix} onChange={(e) => setChoix(Number(e.target.value))} className="mt-1 block w-full p-2 rounded border border-lh-or bg-lh-parchemin text-lh-encre">
            {persos.map((p, i) => <option key={p.id} value={i}>{p.nom || pseudo}</option>)}
          </select>
        </label>
      )}
      {erreur ? <p role="alert" className="text-sm">La carte n’a pas pu être dessinée sur cet appareil.</p> : carte ? (
        <div className="text-center">
          <img src={carte} alt={`Carte de vœux de ${nom}`} className="mx-auto w-52 rounded shadow-lg mb-3" />
          <a href={carte} download={`carte-de-noel-1899-${enNomDeFichier(nom)}.png`} className="inline-flex items-center min-h-[44px] px-6 rounded-full bg-lh-or-clair text-lh-encre hover:text-lh-encre font-bold hover:opacity-90">Télécharger la carte</a>
        </div>
      ) : <p className="text-sm italic">L’encre sèche…</p>}
    </section>
  );
}
