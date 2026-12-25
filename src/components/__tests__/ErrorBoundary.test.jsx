import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

vi.mock('../../utils/errorLogger', () => ({ logError: vi.fn() }));

import ErrorBoundary from '../ErrorBoundary';

const Casse = ({ message }) => { throw new Error(message); };
const CHUNK = 'Failed to fetch dynamically imported module: https://exemple.fr/assets/GenerateurMenu-abc.js';

describe('ErrorBoundary — module introuvable après un déploiement', () => {
  const locationOriginale = window.location;
  let reload;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    sessionStorage.clear();
    reload = vi.fn();
    Object.defineProperty(window, 'location', { configurable: true, value: { reload } });
  });

  afterEach(() => {
    Object.defineProperty(window, 'location', { configurable: true, value: locationOriginale });
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  const planter = (message) => {
    const rendu = render(<ErrorBoundary><Casse message={message} /></ErrorBoundary>);
    act(() => { vi.advanceTimersByTime(1500); });
    return rendu;
  };

  it.each([
    ['Chrome', CHUNK],
    ['Firefox', 'error loading dynamically imported module: https://exemple.fr/assets/Step1-abc.js'],
    ['Safari', 'Importing a module script failed.'],
  ])('recharge la page (%s)', (_, message) => {
    planter(message);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it('ne boucle pas : un second échec rapproché affiche l\'écran d\'erreur', () => {
    planter(CHUNK).unmount();
    planter(CHUNK);
    expect(reload).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Perturbation du Tissu')).toBeTruthy();
  });

  it('ne recharge pas pour une erreur ordinaire', () => {
    planter('Cannot read properties of undefined');
    expect(reload).not.toHaveBeenCalled();
    expect(screen.getByText('Perturbation du Tissu')).toBeTruthy();
  });
});
