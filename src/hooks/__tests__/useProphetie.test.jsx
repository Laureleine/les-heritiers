import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';

vi.mock('../../config/supabase', () => ({
    supabase: { auth: { getSession: vi.fn().mockResolvedValue({ data: { session: { access_token: 'jeton' } } }) } },
}));

import { useProphetie } from '../useProphetie';

const repondre = (status, corps) => vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    ok: status < 400, status, json: async () => corps,
}));

describe('useProphetie — remontée des erreurs', () => {
    let consoleError;
    beforeEach(() => { consoleError = vi.spyOn(console, 'error').mockImplementation(() => {}); });
    afterEach(() => { consoleError.mockRestore(); vi.unstubAllGlobals(); });

    it('journalise la vraie cause sans la montrer au joueur', async () => {
        repondre(500, { error: 'Erreur interne', detail: '503 UNAVAILABLE: model overloaded' });
        const { result } = renderHook(() => useProphetie());
        await act(() => result.current.revelerSonge('perso-1', null));

        expect(consoleError).toHaveBeenCalledWith('useProphetie:', expect.any(Error), '503 UNAVAILABLE: model overloaded');
        expect(result.current.errorMessage).toBe('Erreur interne');
    });

    it('reste silencieux sur un 403 (refus attendu)', async () => {
        repondre(403, { error: 'Accès refusé' });
        const { result } = renderHook(() => useProphetie());
        await act(() => result.current.revelerSonge('perso-1', null));

        expect(consoleError).not.toHaveBeenCalled();
        expect(result.current.errorMessage).toBe('Accès refusé');
    });
});
