"use client";

import { useEffect, useRef } from "react";

/**
 * Field of small brand-coloured dots that slowly breathes and swells around the
 * pointer (reference: healthus.ai closing section). Canvas, ~30fps, paused when
 * off screen; a single still frame under reduced motion.
 */
export function DotField({ className, tone = "brand" }: { className?: string; tone?: "brand" | "light" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const light = tone === "light";
    const GAP = light ? 16 : 13;
    let w = 0;
    let h = 0;
    let raf = 0;
    let seen = false;
    let last = 0;
    const m = { x: -999, y: -999 };

    const hash = (x: number, y: number) => {
      const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return s - Math.floor(s);
    };
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (let j = 0, y = GAP / 2; y < h; y += GAP, j++) {
        for (let i = 0, x = GAP / 2; x < w; x += GAP, i++) {
          const n = hash(i, j);
          const wave = 0.5 + 0.5 * Math.sin(t * 0.0009 + n * 6.28 + x * 0.006 - y * 0.004);
          const d = Math.hypot(x - m.x, y - m.y);
          const near = d < 150 ? 1 - d / 150 : 0;
          const a = (n > 0.34 ? 0.22 + 0.85 * wave * n : 0.08) + near * 0.5;
          const r = 1.7 + wave * 0.7 + near * 1.8;
          const k = x / w;
          ctx.fillStyle = light ? `rgba(255,255,255,${Math.min(0.75, a * 0.32 + near * 0.35)})` : `rgba(${Math.round(2 + 30 * k)},${Math.round(140 + 72 * k)},${Math.round(142 - 5 * k)},${Math.min(1, a)})`;
          ctx.fillRect(x - r / 2, y - r / 2, r, r);
        }
      }
    };
    const loop = (t: number) => {
      raf = seen ? window.requestAnimationFrame(loop) : 0;
      if (t - last < 32) return;
      last = t;
      draw(t);
    };
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(last);
    };
    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      m.x = e.clientX - r.left;
      m.y = e.clientY - r.top;
    };
    const ro = new ResizeObserver(size);
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting && !calm;
      if (seen && !raf) raf = window.requestAnimationFrame(loop);
    });
    io.observe(c);
    if (!calm) window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [tone]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
