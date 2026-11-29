// src/utils/pdfGenerator.js
import React from 'react';
import { renderToString } from 'react-dom/server';
import FicheParchemin from '../components/recap/FicheParchemin';
import { characterReducer } from './characterEngine';

export const exportToPDF = (character, gameData = {}, detailed = false, printWindow = null) => {
    // 1. Hydratation via le reducer — recalcule computedStats (combat, futiles, bible…)
    //    identique au chemin du contexte, qu'on vienne du Bilan ou de la liste de persos
    const hydratedCharacter = characterReducer(character, { type: 'LOAD_CHARACTER', payload: character, gameData });

    // URL de base absolue pour que les assets fonctionnent dans la fenêtre d'impression
    const baseUrl = window.location.origin;

    // 2. On transforme notre composant pur en chaîne HTML
    const htmlContent = renderToString(
        <FicheParchemin character={hydratedCharacter} gameData={gameData} detailed={detailed} baseUrl={baseUrl} />
    );

    // 2. On prépare la fenêtre d'impression (réutilise celle passée en paramètre si disponible)
    if (!printWindow) printWindow = window.open('', '_blank');
    if (!printWindow) throw new Error("Pop-ups bloquées — autorisez les pop-ups pour ce site dans votre navigateur.");

    // 3. On injecte le HTML + Tailwind CSS (pour que les grilles et couleurs fonctionnent à l'impression)
    const fullHtml = `
        <!DOCTYPE html>
        <html lang="fr">
        <head>
            <meta charset="UTF-8">
            <title>Fiche_${character.nom || 'Heritier'}</title>
            <script src="https://cdn.tailwindcss.com"></script>
            <style>
                body { background: #faf6ed; padding: 20px; }
                @media print {
                    body { background: #faf6ed; padding: 0; margin: 0; }
                    .no-print { display: none !important; }
                }
            </style>
        </head>
        <body>
            <!-- ✨ LE RETOUR DU BOUTON D'ÉVASION MOBILE (Invisible à l'impression) -->
            <button 
                onclick="window.close()" 
                class="no-print" 
                style="position: fixed; top: 15px; right: 15px; background: #b45309; color: white; padding: 12px 20px; border-radius: 8px; font-weight: bold; border: 2px solid #78350f; box-shadow: 0 4px 6px rgba(0,0,0,0.4); z-index: 1000; cursor: pointer; font-family: ui-sans-serif, system-ui, sans-serif; font-size: 14px;"
            >
                ✕ Fermer le Parchemin
            </button>

            ${htmlContent}

            <script>
                // Découpe en feuilles : chaque .recap-page a la taille fixe d'une feuille imprimée.
                // Les rubriques qui dépassent partent sur une feuille de suite (même fond, même marges).
                // L'écran montre ces feuilles, l'impression imprime ces mêmes feuilles : rendu identique.
                function decouperEnFeuilles() {
                    document.querySelectorAll('.recap-page').forEach(function (feuille) {
                        var cur = feuille;
                        for (var garde = 0; garde < 20; garde++) {
                            var r = cur.getBoundingClientRect();
                            var limite = r.bottom - parseFloat(getComputedStyle(cur).paddingBottom);
                            var enfants = Array.prototype.slice.call(cur.children);
                            // i > 0 : au moins une rubrique reste sur la feuille (pas de boucle infinie)
                            var idx = enfants.findIndex(function (e, i) { return i > 0 && e.getBoundingClientRect().bottom > limite + 0.5; });
                            if (idx === -1) break;
                            // Bloc à deux colonnes qui déborde : on garde sur cette feuille les rubriques
                            // qui y tiennent, les suivantes partent dans un bloc identique sur la feuille de suite
                            var bloc = enfants[idx];
                            if (bloc.classList.contains('recap-deux-colonnes') && bloc.children.length > 1) {
                                var blocSuite = bloc.cloneNode(false);
                                while (bloc.children.length > 0 && bloc.getBoundingClientRect().bottom > limite + 0.5) {
                                    blocSuite.prepend(bloc.lastElementChild);
                                }
                                if (bloc.children.length > 0) {
                                    bloc.after(blocSuite);
                                    enfants = Array.prototype.slice.call(cur.children);
                                    idx = idx + 1;
                                } else {
                                    while (blocSuite.firstElementChild) bloc.appendChild(blocSuite.firstElementChild);
                                }
                            }
                            // Un titre de rubrique ne reste pas seul en bas de feuille : il suit son contenu
                            while (idx > 1 && enfants[idx - 1].classList.contains('carac-main-title')) idx--;
                            var suite = cur.cloneNode(false);
                            suite.classList.remove('recap-page-1', 'recap-page-2');
                            cur.after(suite);
                            enfants.slice(idx).forEach(function (e) { suite.appendChild(e); });
                            cur = suite;
                        }
                    });
                }

                // Petits écrans : on réduit l'affichage des feuilles (jamais à l'impression)
                function ajusterZoom() {
                    var mm = document.createElement('div');
                    mm.style.width = '204mm'; document.body.appendChild(mm);
                    var largeur = mm.offsetWidth + 40; mm.remove();
                    document.body.style.zoom = Math.min(1, window.innerWidth / largeur);
                }
                window.addEventListener('beforeprint', function () { document.body.style.zoom = 1; });
                window.addEventListener('afterprint', ajusterZoom);
                window.addEventListener('resize', ajusterZoom);

                // On laisse une seconde magique à Tailwind pour analyser et générer son CSS
                setTimeout(() => {
                    (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
                        decouperEnFeuilles();
                        ajusterZoom();
                        window.print();
                    });
                }, 1200);
            </script>
        </body>
        </html>
    `;

    printWindow.document.write(fullHtml);
    printWindow.document.close();
};