"use client";

import { useEffect } from "react";

/**
 * Wegen app/loading.tsx wird der Seiteninhalt gestreamt und erst nachträglich eingeblendet.
 * Der Browser findet das Sprungziel aus der URL dann nicht immer. Dieser Effekt läuft, sobald
 * der Inhalt da ist, und holt den Sprung nach, falls noch nicht gescrollt wurde.
 */
export default function InitialHashScroll() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && window.scrollY === 0) document.getElementById(id)?.scrollIntoView();
  }, []);

  return null;
}
