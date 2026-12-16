"use client";

import { useSyncExternalStore } from "react";

/** true când ecranul e cel puțin `px` lățime (pe server: false, deci varianta simplă). */
export function useMinWidth(px: number): boolean {
  const q = `(min-width: ${px}px)`;
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(q);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(q).matches,
    () => false
  );
}
