import React from 'react';
import { logError } from '../utils/errorLogger';

const LORE_MESSAGES = [
    "Les Miroirs de l'Éther se sont voilés... un souffle d'Anomalie a troublé le Tissu.",
    "Le Grimoire a frémit — une page s'est déchirée dans l'invisible.",
    "Les Fils du Destin se sont emmêlés. Les Fées des Rouages s'affairent à les démêler.",
    "Une interférence féerique a interrompu la Connexion. Patience, Héritier.",
];

function getLoreMessage(fingerprint) {
    const idx = fingerprint
        ? Math.abs(parseInt(fingerprint, 36)) % LORE_MESSAGES.length
        : 0;
    return LORE_MESSAGES[idx];
}

// Après un déploiement, un onglet resté ouvert réclame des modules qui n'existent plus en ligne.
// React.lazy mémorise l'échec : seul un rechargement de la page permet d'en sortir.
const MODULE_INTROUVABLE = /dynamically imported module|Importing a module script failed/i;
const CLE_RECHARGEMENT = 'heritiers_rechargement_module';

// Un seul rechargement par minute, pour ne jamais boucler (hors ligne, par exemple)
function peutRecharger() {
    try {
        if (Date.now() - Number(sessionStorage.getItem(CLE_RECHARGEMENT)) < 60_000) return false;
        sessionStorage.setItem(CLE_RECHARGEMENT, String(Date.now()));
        return true;
    } catch {
        return false;
    }
}

export default class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, recovering: false, retried: false };
        this._fingerprint = null;
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, info) {
        // React wraps thrown values in Error(#520, { cause: original }). Log the real cause.
        const realError = error?.cause || error;

        // Calcule fingerprint identique à errorLogger
        const stack = realError?.stack || error?.stack || '';
        const message = realError?.message || error?.message || 'Erreur inconnue';
        const stackTop = stack.split('\n').slice(0, 3).join('|');
        const raw = `${message}|${stackTop}`;
        let hash = 0;
        for (let i = 0; i < raw.length; i++) {
            hash = (Math.imul(31, hash) + raw.charCodeAt(i)) | 0;
        }
        this._fingerprint = Math.abs(hash).toString(36);

        logError({
            type: 'crash',
            message,
            stack,
            componentStack: info?.componentStack,
        });

        if (MODULE_INTROUVABLE.test(message) && peutRecharger()) {
            this.setState({ recovering: true });
            // Le délai laisse partir le log avant le rechargement
            setTimeout(() => window.location.reload(), 1200);
            return;
        }

        // Tentative de recovery automatique (1 seule fois)
        if (!this.state.retried) {
            this.setState({ recovering: true });
            setTimeout(() => {
                this.setState({ hasError: false, error: null, recovering: false, retried: true });
            }, 1200);
        }
    }

    handleReload() {
        window.location.reload();
    }

    render() {
        if (this.state.recovering) {
            return (
                <div className="fixed inset-0 flex items-center justify-center bg-stone-50">
                    <div className="text-center text-stone-500 animate-pulse font-serif text-lg">
                        ✦ Réparation du Tissu en cours…
                    </div>
                </div>
            );
        }

        if (this.state.hasError) {
            const lore = getLoreMessage(this._fingerprint);
            return (
                <div className="fixed inset-0 flex flex-col items-center justify-center bg-stone-50 px-6">
                    <div className="max-w-md text-center space-y-6">
                        <div className="text-5xl">✦</div>
                        <h1 className="font-serif text-2xl font-bold text-stone-800">
                            Perturbation du Tissu
                        </h1>
                        <p className="text-stone-600 leading-relaxed font-serif italic">
                            {lore}
                        </p>
                        <p className="text-stone-400 text-sm">
                            L'anomalie a été consignée dans le Bureau des Anomalies.
                        </p>
                        <button
                            onClick={this.handleReload}
                            className="px-6 py-3 bg-stone-800 text-stone-50 rounded-lg font-serif hover:bg-stone-700 transition-colors"
                        >
                            Recharger l'application
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
