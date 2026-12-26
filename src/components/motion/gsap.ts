"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register once, on the client only.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  // Tells the boot script (app/layout.tsx) that the motion layer loaded.
  (window as Window & { __clinicyMotion?: boolean }).__clinicyMotion = true;
}

/** Media query that gates every animation in the project. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * Motion vocabulary (matched to the reference site, transia.com.sa):
 *  - one entrance curve: power3.out
 *  - reveal on scroll:   40px rise + fade, 0.8s, batch stagger ≤ 0.12s, trigger at 88% viewport
 *  - hero entrance:      32px rise + fade, 0.8s, 0.1s stagger; visual scales 0.94 → 1 over 1.2s
 *  - menus:              clip-path wipe 0.5s, items rise 24px with 0.06s stagger, reverse at 1.5×
 *  - counters:           2s count-up, trigger at 90% viewport
 *  - marquee:            60s linear loop (CSS)
 */
export const EASE = "power3.out";

export { gsap, ScrollTrigger, useGSAP };
