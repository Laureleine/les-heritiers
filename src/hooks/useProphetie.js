import { useState, useCallback } from 'react';
import { supabase } from '../config/supabase';

const FUNCTION_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-prophetie`;
const ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export function useProphetie() {
    const [showSonge, setShowSonge] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [prophetieText, setProphetieText] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);

    const revelerSonge = useCallback(async (characterId, existingProphetie) => {
        if (existingProphetie) {
            setProphetieText(existingProphetie);
            setShowSonge(true);
            return;
        }

        setIsGenerating(true);
        setShowSonge(true);
        setErrorMessage(null);

        try {
            const { data: { session } } = await supabase.auth.getSession();
            const token = session?.access_token;

            const res = await fetch(FUNCTION_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'apikey': ANON_KEY,
                },
                body: JSON.stringify({ characterId }),
            });

            const json = await res.json();
            if (!res.ok) {
                const err = new Error(json.error || 'Erreur inconnue');
                err.httpStatus = res.status;
                err.detail = json.detail;
                throw err;
            }
            setProphetieText(json.prophetie);
        } catch (e) {
            // 403 = comportement métier attendu (Docte sans Songe révélé, accès refusé) — pas une vraie erreur
            if (e.httpStatus !== 403) console.error('useProphetie:', e, ...(e.detail ? [e.detail] : []));
            setProphetieText(null);
            setShowSonge(false);
            setErrorMessage(e.message || 'Erreur inconnue');
        } finally {
            setIsGenerating(false);
        }
    }, []);

    const fermerSonge = useCallback(() => {
        setShowSonge(false);
        setErrorMessage(null);
    }, []);

    return { showSonge, isGenerating, prophetieText, errorMessage, revelerSonge, fermerSonge };
}
