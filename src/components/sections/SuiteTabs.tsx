"use client";

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import clsx from "clsx";
import { gsap } from "@/components/motion/gsap";
import { TextLink } from "@/components/ui/Button";
import { Headline, Section } from "@/components/ui/primitives";
import { HOME } from "@/content/site";
import { asset } from "@/components/ui/asset";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * "What you get" — tabbed product visual. Tabs follow the WAI-ARIA pattern
 * (arrow keys move, Home/End jump). A pill slides under the active tab; the
 * device swaps with a directional 3D turn: the outgoing one turns away and
 * fades, the incoming one turns in from the other side and settles, then its
 * link rises in. All panels stay stacked in one grid cell, so the switch never
 * shifts layout. Reduced motion: instant swap, no pill travel.
 */
export function SuiteTabs() {
  const s = HOME.suite;
  const [active, setActive] = useState(0);
  const prev = useRef(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const panels = useRef<Array<HTMLDivElement | null>>([]);
  const list = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const id = useId();

  // Pill position follows the active tab (and re-measures on resize / font load).
  useLayoutEffect(() => {
    const measure = () => {
      const t = tabs.current[active];
      if (t) setPill({ x: t.offsetLeft, w: t.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (list.current) ro.observe(list.current);
    return () => ro.disconnect();
  }, [active]);

  // Panel swap.
  useLayoutEffect(() => {
    const from = prev.current;
    prev.current = active;
    const all = panels.current.filter(Boolean) as HTMLDivElement[];
    const inEl = panels.current[active];
    const outEl = panels.current[from];
    if (!inEl) return;

    if (from === active || reduced()) {
      all.forEach((p, i) => gsap.set(p, { autoAlpha: i === active ? 1 : 0, clearProps: "transform" }));
      return;
    }

    const rtl = document.documentElement.dir === "rtl" ? -1 : 1;
    const d = (active > from ? 1 : -1) * rtl;
    const inImg = inEl.querySelector("[data-suite-device]");
    const inLink = inEl.querySelector("[data-suite-link]");
    const outImg = outEl?.querySelector("[data-suite-device]");

    gsap.killTweensOf(all);
    all.forEach((p, i) => {
      if (i !== active && i !== from) gsap.set(p, { autoAlpha: 0 });
    });

    const tl = gsap.timeline({ defaults: { overwrite: "auto" } });
    if (outEl && outImg) {
      tl.to(outEl, { autoAlpha: 0, duration: 0.35, ease: "power2.in" }, 0).to(
        outImg,
        { xPercent: -12 * d, rotateY: 18 * d, scale: 0.92, duration: 0.45, ease: "power2.in" },
        0,
      );
    }
    tl.set(inEl, { autoAlpha: 1 }, 0.18)
      .fromTo(
        inImg,
        { xPercent: 14 * d, rotateY: -20 * d, scale: 0.9, opacity: 0, filter: "blur(6px)" },
        { xPercent: 0, rotateY: 0, scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.9, ease: "expo.out", clearProps: "filter" },
        0.18,
      )
      .fromTo(inLink, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, ease: "expo.out" }, 0.55);
    return () => {
      tl.progress(1);
    };
  }, [active]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = s.tabs.length - 1;
    const dir = document.documentElement.dir === "rtl" ? -1 : 1;
    let next = active;
    if (e.key === "ArrowRight") next = active + dir;
    else if (e.key === "ArrowLeft") next = active - dir;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    next = (next + s.tabs.length) % s.tabs.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <Section labelledBy="suite-title" line="start" tone="mist" className="text-center">
      <Headline id="suite-title">{s.title}</Headline>

      <div data-scroll-reveal="" className="relative mt-9 rounded-panel bg-white shadow-card px-4 pt-6 pb-8 lg:mt-14 lg:px-12 lg:pt-10 lg:pb-12">
        <div
          ref={list}
          role="tablist"
          aria-label={s.title}
          onKeyDown={onKey}
          className="relative mx-auto inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-mist p-1.5 scrollbar-none"
        >
          <span
            aria-hidden="true"
            className={clsx(
              "absolute top-1.5 bottom-1.5 left-0 rounded-full bg-button transition-[translate,width] duration-500 ease-expo motion-reduce:transition-none",
              !pill && "hidden",
            )}
            style={pill ? { width: pill.w, translate: `${pill.x}px 0` } : undefined}
          />
          {s.tabs.map((t, i) => (
            <button
              key={t.label}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={active === i}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className={clsx(
                "relative z-10 h-11 cursor-pointer rounded-full px-3 text-[13px] sm:px-5 sm:text-[15px] font-display font-semibold whitespace-nowrap transition-colors duration-300 motion-reduce:transition-none lg:h-12 lg:px-6",
                active === i ? "text-ink" : "text-muted hover:text-ink",
                active === i && !pill && "bg-button",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative mx-auto mt-8 grid max-w-[1100px] [perspective:1600px] lg:mt-10 2xl:max-w-[1280px]">
          {s.tabs.map((t, i) => (
            <div
              key={t.label}
              ref={(el) => {
                panels.current[i] = el;
              }}
              role="tabpanel"
              id={`${id}-panel-${i}`}
              aria-labelledby={`${id}-tab-${i}`}
              aria-hidden={active !== i}
              inert={active !== i}
              className={clsx("col-start-1 row-start-1 flex flex-col items-center gap-6", i !== 0 && "invisible opacity-0")}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-suite-device=""
                src={asset(`/img/product-${t.visual}.webp`)}
                alt={`${t.label} in Clinicy, shown on a tablet`}
                width={1280}
                height={706}
                loading={i === 0 ? "lazy" : "eager"}
                className="w-full max-w-[860px] will-change-transform [transform-style:preserve-3d] 2xl:max-w-[1000px]"
              />
              <span data-suite-link="">
                <TextLink href={t.href}>Explore {t.label}</TextLink>
              </span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
