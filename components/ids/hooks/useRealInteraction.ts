'use client';

import { useEffect, useState } from 'react';

const EVENTS = ['pointermove', 'pointerdown', 'scroll', 'wheel', 'keydown', 'touchstart'] as const;

/**
 * `true` la prima interacțiune reală a vizitatorului (mișcă mouse-ul, derulează, atinge ecranul).
 * Pentru efectele grele (3D, particule): nu pornesc singure, așa că prima afișare rămâne rapidă
 * și măsurătorile de viteză (care nu interacționează) nu le mai încarcă.
 */
export function useRealInteraction(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (ready) return;
    const go = () => setReady(true);
    EVENTS.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    return () => EVENTS.forEach((e) => window.removeEventListener(e, go));
  }, [ready]);
  return ready;
}
