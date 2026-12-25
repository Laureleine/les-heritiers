// Où en sont les chercheurs : pseudo et total seulement, jamais les heures trouvées (ce serait un indice).
import React, { useEffect, useState } from 'react';
import { supabase } from '../config/supabase';

const MEDAILLES = { 1: '🥇', 2: '🥈', 3: '🥉' };

export default function ClassementNoel() {
  const [lignes, setLignes] = useState(null);
  const [erreur, setErreur] = useState(false);

  useEffect(() => {
    let annule = false;
    (async () => {
      try {
        const { data, error } = await supabase.rpc('noel_classement');
        if (error) throw error;
        if (!annule) setLignes(data || []);
      } catch {
        if (!annule) setErreur(true);
      }
    })();
    return () => { annule = true; };
  }, []);

  const moi = lignes?.find(l => l.moi);
  const classes = lignes?.filter(l => l.rang).length;

  return (
    <section aria-label="Les chercheurs de minuit" className="border-t border-amber-200 pt-4">
      <p className="font-bold mb-2">Les chercheurs de minuit</p>
      {erreur && <p className="text-sm italic text-stone-600">Le classement est indisponible pour le moment.</p>}
      {!erreur && !lignes && <p className="text-sm italic text-stone-600">On compte les coups…</p>}
      {lignes && !moi && <p className="text-sm italic text-stone-600 mb-2">Trouvez une première surprise pour entrer au classement.</p>}
      {moi?.rang && <p className="text-sm text-amber-900 mb-2">Vous êtes <strong>{moi.rang === 1 ? '1er' : `${moi.rang}e`} sur {classes}</strong>.</p>}
      {lignes?.length > 0 && (
        <ol className="max-h-60 overflow-y-auto text-sm" tabIndex={0} aria-label="Classement">
          {lignes.map((l, i) => (
            <li key={i} aria-current={l.moi || undefined} className={`flex items-center gap-3 px-3 py-2 rounded ${l.moi ? 'bg-amber-100 font-bold text-amber-900' : ''}`}>
              <span className="w-7 shrink-0 text-right">{l.rang ? `${l.rang}.` : '–'}</span>
              <span className="flex-1 min-w-0 break-words">
                <span>{l.pseudo}</span>{MEDAILLES[l.rang] && <span aria-hidden="true"> {MEDAILLES[l.rang]}</span>}{l.moi && <span> (vous)</span>}{!l.rang && <span className="italic font-normal"> · hors concours</span>}
              </span>
              <span className="shrink-0">{l.total}/12{l.total === 12 && <span aria-hidden="true"> 🕛</span>}</span>
            </li>
          ))}
        </ol>
      )}
      <p className="text-sm text-stone-600 mt-3">À nombre égal de surprises, la meilleure place revient à qui les a trouvées en premier. La fête s’achève le 6 janvier au soir : les trois premiers recevront alors chacun une surprise bien à eux.</p>
    </section>
  );
}
