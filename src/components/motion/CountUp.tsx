"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK, EASE } from "./gsap";

type Props = {
  /** Final number, e.g. 85 */
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

const format = (n: number) => Math.round(n).toLocaleString("en-US");

/**
 * Counts from 0 to `value` over 2s the first time it scrolls into view.
 * The final value is server-rendered, so it is correct without JS and
 * under reduced motion.
 */
export function CountUp({ value, prefix = "", suffix = "", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = ref.current;
        if (!el) return;
        const state = { n: 0 };
        gsap.to(state, {
          n: value,
          duration: 2,
          ease: EASE,
          onStart: () => {
            el.textContent = prefix + format(0) + suffix;
          },
          onUpdate: () => {
            el.textContent = prefix + format(state.n) + suffix;
          },
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <span ref={ref} dir="ltr" className={className}>
      {prefix + format(value) + suffix}
    </span>
  );
}
