"use client";

import { useEffect, useState, type RefObject } from "react";

/** Index of the child of `list` that sits at the reading position (60% of the viewport). */
export function useFocusIndex(list: RefObject<HTMLElement | null>) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const kids = list.current?.children;
      if (!kids?.length) return;
      const y = window.innerHeight * 0.6;
      let next = 0;
      for (let i = 0; i < kids.length; i++) if (kids[i].getBoundingClientRect().top <= y) next = i;
      setIndex(next);
    };
    const on = () => {
      if (!raf) raf = window.requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [list]);
  return index;
}
