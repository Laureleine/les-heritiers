// Non-régression PDF :
// - pages blanches intercalées (pages 2 et 4) : une page plus haute que la zone imprimable
//   (A4 297mm - marges @page) déborde sur une feuille vide ;
// - contenu coupé en bas de page (overflow hidden + hauteur fixe) : Contacts, Érudition… disparaissaient.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';

const source = readFileSync(join(__dirname, 'FicheParchemin.jsx'), 'utf8');

describe('FicheParchemin — CSS d\'impression', () => {
    it('toute hauteur fixe tient dans la zone imprimable A4', () => {
        const marginMatch = source.match(/@page\s*\{[^}]*margin:\s*(\d+(?:\.\d+)?)mm/);
        const pageMargin = marginMatch ? parseFloat(marginMatch[1]) : 0;
        const printable = 297 - 2 * pageMargin;

        const heights = [...source.matchAll(/height:\s*(\d+(?:\.\d+)?)mm\s*!important/g)].map(m => parseFloat(m[1]));
        heights.forEach(h => expect(h).toBeLessThan(printable));
    });

    it('les pages de fiche ne coupent pas leur contenu', () => {
        expect(source).not.toMatch(/overflow:\s*hidden\s*!important/);
    });

    it("aperçu PDF : mêmes règles à l'écran et à l'impression (pas de @media print en mode feuille)", () => {
        const feuille = source.slice(source.indexOf('const feuilleRules'), source.indexOf('const appPrintRules'));
        expect(feuille).not.toMatch(/@media print/);
        expect(feuille).toMatch(/height:\s*290mm/);
    });
});
