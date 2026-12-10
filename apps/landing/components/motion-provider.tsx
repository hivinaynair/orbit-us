"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/** Elements that rise in on scroll: section headings (.rv) and cards (.lift). */
const REVEAL = ".rv, main .lift:not(.rv)";
/** Siblings that enter together cascade by this much, up to MAX_STAGGER steps. */
const STAGGER_MS = 90;
const MAX_STAGGER = 4;

/**
 * Smooth scrolling (Lenis) and scroll reveals for the whole page.
 * Both stay off for visitors who ask their OS for reduced motion.
 */
export function MotionProvider() {
  const [smooth, setSmooth] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    setSmooth(true);

    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL));
    const timers: ReturnType<typeof setTimeout>[] = [];

    const show = (el: HTMLElement) => {
      el.classList.add("is-in");
      const delay = Number.parseInt(el.style.getPropertyValue("--rv-d") || "0", 10);
      // Once it has landed, drop the reveal classes so hover and tap motion feel instant again.
      timers.push(setTimeout(() => el.classList.remove("rv", "is-in"), 900 + delay));
    };

    for (const el of els) {
      el.classList.add("rv");
      const siblings = Array.from(el.parentElement?.children ?? []).filter((c) =>
        c.matches(REVEAL),
      );
      const i = Math.min(siblings.indexOf(el), MAX_STAGGER);
      if (i > 0) el.style.setProperty("--rv-d", `${i * STAGGER_MS}ms`);
    }

    // Anything already on screen is shown straight away, so nothing above the fold flickers.
    const fold = window.innerHeight;
    for (const el of els) {
      if (el.getBoundingClientRect().top < fold) el.classList.add("is-in");
    }
    root.classList.add("js-reveal");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          show(e.target as HTMLElement);
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    for (const el of els) {
      if (!el.classList.contains("is-in")) io.observe(el);
    }

    return () => {
      io.disconnect();
      for (const t of timers) clearTimeout(t);
      root.classList.remove("js-reveal");
    };
  }, []);

  if (!smooth) return null;
  return <ReactLenis root options={{ anchors: { offset: -72 }, lerp: 0.1 }} />;
}
