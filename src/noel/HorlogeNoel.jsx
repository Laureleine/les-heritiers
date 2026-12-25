// L'horloge des douze coups de minuit : compteur, scènes à revoir et cadeaux.
import React, { useEffect, useState } from 'react';
import ModalShell, { ModalHeader } from '../components/ui/ModalShell';
import { useNoel } from './NoelContext';
import { possedeCadeaux } from './heures';
import { lireLocal } from './reglesNoel';
import OeufNoel, { BonnetNoel } from './OeufNoel';
import CadeauxNoel from './CadeauxNoel';
import ClassementNoel from './ClassementNoel';
import './noel.css';

const ROMAINS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
const NOMS_SCENES = { salon: 'Le Salon', nuit: 'La Nuit de neige', fees: 'Le Noël des Fées' };

function Cadran({ trouvees, taille, chiffres }) {
  const angle = trouvees.length * 30;
  return (
    <svg viewBox="-100 -100 200 200" width={taille} height={taille} aria-hidden="true">
      <circle r="96" fill="#0a1c36" stroke="#d4aa4e" strokeWidth="7" /><circle r="84" fill="none" stroke="#7a6220" strokeWidth="1.5" />
      {ROMAINS.map((r, i) => {
        const a = (i * Math.PI) / 6; const x = Math.sin(a) * 68; const y = -Math.cos(a) * 68;
        const sonnee = trouvees.includes(i || 12);
        return chiffres
          ? <text key={r} x={x} y={y + 6} textAnchor="middle" fontSize="18" fontWeight="bold" fill={sonnee ? '#ffdf94' : '#5b7396'}>{r}</text>
          : <circle key={r} cx={x} cy={y} r="8" fill={sonnee ? '#ffdf94' : '#38537a'} />;
      })}
      <g className="noel-aiguille" style={{ transform: `rotate(${angle}deg)` }}><path d="M-5 8L0 -46L5 8Z" fill="#ffdf94" /></g>
      <path d="M-3.5 10L0 -62L3.5 10Z" fill="#faf6ed" /><circle r="7" fill="#d4aa4e" />
    </svg>
  );
}

export default function HorlogeNoel({ userProfile }) {
  const { trouvees, revoirScene, sceneCourante, cadeauxGagnes, fermerCadeaux, pixieMasquee } = useNoel();
  const [ouverte, setOuverte] = useState(false);
  const montree = ouverte || cadeauxGagnes;
  const n = trouvees.length;

  const fermer = () => { setOuverte(false); fermerCadeaux(); };
  useEffect(() => {
    if (!montree) return undefined;
    const surTouche = (e) => { if (e.key === 'Escape') fermer(); };
    document.addEventListener('keydown', surTouche);
    return () => document.removeEventListener('keydown', surTouche);
  });

  const revoir = (choix) => { fermer(); revoirScene(choix); };
  const vues = lireLocal(`noel_scenes_${userProfile.id}`, null)?.vues || [];

  return (
    <>
      <div className="fixed bottom-6 left-6 z-40">
        <button type="button" onClick={() => setOuverte(true)} aria-label={`Horloge de Noël, ${n} coups sur 12`} title="Les douze coups de minuit" className="block rounded-full shadow-xl hover:scale-110 transition-transform">
          <Cadran trouvees={trouvees} taille={62} />
        </button>
        {pixieMasquee && <OeufNoel heure={8} touches={5} nom="Le bonnet de Pixie, oublié sur l’horloge" className="absolute -top-6 left-4"><BonnetNoel /></OeufNoel>}
      </div>

      {montree && (
        <div className="relative z-[160]">
          <ModalShell onClose={fermer} labelledBy="noel-horloge-titre">
            <ModalHeader id="noel-horloge-titre" title={<span className="text-lh-parchemin">Les douze coups de minuit</span>} icon="🕛" onClose={fermer} />
            <div className="p-5 overflow-y-auto space-y-5 font-serif text-stone-800">
              <div className="flex flex-col items-center gap-2 text-center">
                <Cadran trouvees={trouvees} taille={190} chiffres />
                <p className="text-xl font-bold text-amber-900">{n} sur 12</p>
                <p className="text-sm italic text-stone-600">
                  {n === 12 ? 'Minuit a sonné. Joyeux Noël 1899 !' : 'Douze surprises se cachent dans le Grimoire. Trouvez-les toutes : des étrennes vous attendent.'}
                </p>
              </div>

              {possedeCadeaux(userProfile.profile) && <CadeauxNoel />}

              {n > 0 && n < 12 && <p className="text-sm text-stone-600">Déjà sonnées : {trouvees.map(h => ROMAINS[h % 12]).join(', ')}.</p>}

              <ClassementNoel />

              <div className="border-t border-amber-200 pt-4">
                <p className="font-bold mb-2">Revoir</p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(NOMS_SCENES).filter(([s]) => vues.includes(s)).map(([scene, nom]) => (
                    <button key={scene} type="button" onClick={() => revoir({ scene, givre: false })} className="min-h-[44px] px-4 rounded-full border-2 border-amber-700 text-amber-900 font-bold hover:bg-amber-100">{nom}</button>
                  ))}
                  <button type="button" onClick={() => revoir({ scene: sceneCourante || 'nuit', givre: true })} className="min-h-[44px] px-4 rounded-full bg-lh-nuit text-lh-or-clair font-bold hover:opacity-90">Regivrer la vitre</button>
                </div>
                {vues.length < 3 && <p className="text-sm italic text-stone-600 mt-2">D’autres scènes vous attendent lors de vos prochaines visites.</p>}
              </div>
            </div>
          </ModalShell>
        </div>
      )}
    </>
  );
}
