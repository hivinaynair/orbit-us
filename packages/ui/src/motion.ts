"use client";

import { useEffect, useState } from "react";

/** Easing curves from OrbitUs DESIGN.md (never ease-in on UI). */
export const EASING = {
  out: "cubic-bezier(0.23, 1, 0.32, 1)",
  inOut: "cubic-bezier(0.77, 0, 0.175, 1)",
  drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
} as const;

/** Motion durations in milliseconds from OrbitUs DESIGN.md. */
export const DURATION = {
  press: 160,
  stateChange: 120,
  surfaceEnter: 220,
  surfaceExit: 160,
  sheet: 400,
  scoreFill: 900,
} as const;

/** Default stagger step in milliseconds (capped at 6 items). */
export const STAGGER_MS = 50;

/** Compute a capped stagger delay (ms) for list entrances. */
export function staggerDelay(index: number, stepMs = STAGGER_MS): number {
  return Math.min(Math.max(index, 0), 5) * stepMs;
}

/** Subscribe to the user's `prefers-reduced-motion` media query. */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mediaQuery.matches);
    const onChange = (event: MediaQueryListEvent) => {
      setReduced(event.matches);
    };
    mediaQuery.addEventListener("change", onChange);
    return () => {
      mediaQuery.removeEventListener("change", onChange);
    };
  }, []);

  return reduced;
}
