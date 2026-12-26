"use client";

import { useRef } from "react";
import { Logo } from "@/components/ui/Logo";
import { gsap, useGSAP, MOTION_OK, EASE } from "./gsap";
import { markIntroDone } from "./intro-store";

const SESSION_KEY = "clinicy:intro-played";

/**
 * First-load curtain: the Clinicy logo fades up on the pale studio,
 * holds for a moment, then the curtain lifts and the hero entrance starts.
 * Plays once per browser session; skipped entirely under reduced motion.
 */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const skip = () => {
        el.style.display = "none";
        markIntroDone();
      };

      let played = false;
      try {
        played = window.sessionStorage.getItem(SESSION_KEY) === "1";
      } catch {
        /* storage unavailable: play the intro */
      }
      if (played || !window.matchMedia(MOTION_OK).matches) {
        skip();
        return;
      }

      window.scrollTo(0, 0);

      const tl = gsap
        .timeline({ paused: true })
        .fromTo("[data-intro-logo]", { autoAlpha: 0, y: 16, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.8, ease: EASE })
        .to(el, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "+=0.35")
        .add(markIntroDone, "<0.3")
        .set(el, { display: "none" });

      // Start when fonts are ready so the hero underneath does not reflow mid-lift.
      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      const safety = window.setTimeout(() => tl.play(), 1500);
      fontsReady.then(() => {
        window.clearTimeout(safety);
        tl.play();
      });

      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }

      return () => {
        window.clearTimeout(safety);
        markIntroDone();
      };
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      data-intro=""
      aria-hidden="true"
      className="bg-studio fixed inset-0 z-[70] hidden items-center justify-center overflow-hidden will-change-transform motion-safe:flex [html:not(.js)_&]:!hidden [html.intro-skip_&]:!hidden"
    >
      <div data-intro-logo="" className="invisible text-jade">
        <Logo className="h-12 lg:h-16" title="" />
      </div>
    </div>
  );
}
