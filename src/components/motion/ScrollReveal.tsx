"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, MOTION_OK } from "./gsap";
import { onIntroDone } from "./intro-store";

/**
 * Site-wide entrances, mounted once.
 *  - [data-reveal]         first screen: fades up 24px after the intro lifts
 *  - [data-scroll-reveal]  fades up 28px at 88% of the viewport, batched
 *  - [data-hero-media]     first screen photo settles from scale 1.14 to rest
 *  - [data-zoom]           photo eases from scale 1.16 to 1 while its frame scrolls in
 *  - [data-drift="80"]     moves down that many px while its section scrolls away,
 *                          so it appears to float in front of (or behind) the panel
 *  - [data-inview]         gets data-inview="in" once; CSS does the rest
 *                          (headlines, staged diagrams, footer wordmark)
 * Re-scans after every route change and re-measures when the page grows.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    let mm: gsap.MatchMedia | null = null;
    const ios: IntersectionObserver[] = [];
    let timer = 0;
    let live = true;

    const raf = window.requestAnimationFrame(() => {
      onIntroDone(() => {
        if (!live) return;
        // The root reaches far above the screen, so anything skipped by a fast jump is
        // shown too. In the footer the trigger line is the very bottom edge: the last
        // elements of the page can never rise above it.
        const watch = (selector: string, bottom: string) => {
          const io = new IntersectionObserver(
            (entries) => {
              for (const e of entries) {
                if (!e.isIntersecting) continue;
                e.target.setAttribute("data-inview", "in");
                io.unobserve(e.target);
              }
            },
            { rootMargin: `100000px 0px ${bottom} 0px`, threshold: 0.1 },
          );
          document.querySelectorAll(selector).forEach((el) => io.observe(el));
          ios.push(io);
        };
        watch("main [data-inview]", "-12%");
        watch("footer [data-inview]", "0px");

        mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
          const from = { autoAlpha: 0, y: 28 };
          const to = { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", clearProps: "transform" };
          if (document.querySelector("[data-hero-media]")) gsap.fromTo("[data-hero-media]", { scale: 1.14 }, { scale: 1, duration: 2.2, ease: "expo.out" });
          gsap.utils.toArray<HTMLElement>("[data-zoom]").forEach((el) =>
            gsap.fromTo(el, { scale: 1.16 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "center center", scrub: true } }),
          );
          gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) =>
            gsap.to(el, { y: Number(el.dataset.drift) || 60, ease: "none", scrollTrigger: { trigger: el.closest("section"), start: "top top", end: "bottom top", scrub: true } }),
          );
          if (document.querySelector("[data-reveal]")) gsap.fromTo("[data-reveal]", { ...from, y: 24 }, { ...to, duration: 1.1, stagger: 0.09, delay: 0.15 });
          ScrollTrigger.batch("[data-scroll-reveal]", {
            start: "top 88%",
            once: true,
            onEnter: (batch) => gsap.fromTo(batch, from, { ...to, stagger: Math.min(0.08, 0.5 / batch.length) }),
          });
        });
      });
    });

    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    });
    ro.observe(document.body);

    return () => {
      live = false;
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      ro.disconnect();
      ios.forEach((io) => io.disconnect());
      mm?.revert();
    };
  }, [pathname]);

  return null;
}
