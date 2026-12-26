"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const FOCUS = 0.6; // the dot rides at 60% of the viewport height
const MAX_R = 150;

type Pt = { x: number; y: number };

/** Rounded S-bend path through the stops: vertical runs joined by a horizontal run at each bend. */
function build(start: Pt, stops: Array<{ x: number; bend: number }>, end: number) {
  let d = `M${start.x} ${start.y}`;
  let x = start.x;
  let y = start.y;
  stops.forEach((s, i) => {
    const dx = s.x - x;
    if (Math.abs(dx) < 2) return;
    const nextY = stops[i + 1]?.bend ?? end;
    const r = Math.max(0, Math.min(MAX_R, Math.abs(dx) / 2, s.bend - y, (nextY - s.bend) / (stops[i + 1] ? 2 : 1)));
    const dir = Math.sign(dx);
    d += ` L${x} ${s.bend - r} A${r} ${r} 0 0 ${dir > 0 ? 0 : 1} ${x + dir * r} ${s.bend} L${s.x - dir * r} ${s.bend} A${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${s.x} ${s.bend + r}`;
    x = s.x;
    y = s.bend + r;
  });
  return `${d} L${x} ${end}`;
}

/**
 * One continuous line through the page (reference: healthus.ai). Sections opt in
 * with `data-line`; the route is measured from the live layout, so it follows
 * content changes and screen sizes by itself.
 *  - [data-line-start]  where the line begins (its bottom centre)
 *  - [data-line-bend]   an element whose centre line (or "top" edge) the horizontal run follows
 *  - [data-line-stop]   where the line ends: its top, minus the value in px (28)
 * The bright part is drawn up to the reading position, with a glowing dot on it.
 * Reduced motion: the quiet track only.
 */
export function JourneyLine() {
  const pathname = usePathname();
  const svg = useRef<SVGSVGElement>(null);
  const track = useRef<SVGPathElement>(null);
  const live = useRef<SVGPathElement>(null);
  const dot = useRef<SVGGElement>(null);

  useEffect(() => {
    const root = svg.current?.parentElement;
    if (!root || !svg.current || !track.current || !live.current || !dot.current) return;
    const el = svg.current;
    const paths = [track.current, live.current];
    const g = dot.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    let total = 0;
    let samples: Pt[] = [];
    let cur = 0;
    let raf = 0;
    let timer = 0;

    const target = () => {
      const y = window.innerHeight * FOCUS - root.getBoundingClientRect().top;
      let lo = 0;
      let hi = samples.length - 1;
      if (hi < 1 || y <= samples[0].y) return 0;
      if (y >= samples[hi].y) return 1;
      while (hi - lo > 1) {
        const m = (lo + hi) >> 1;
        if (samples[m].y <= y) lo = m;
        else hi = m;
      }
      const span = samples[hi].y - samples[lo].y || 1;
      return (lo + (y - samples[lo].y) / span) / (samples.length - 1);
    };

    const paint = () => {
      live.current?.setAttribute("stroke-dasharray", `${cur * total} ${total}`);
      const i = cur * (samples.length - 1);
      const a = samples[Math.floor(i)];
      const b = samples[Math.min(samples.length - 1, Math.ceil(i))];
      if (!a || !b) return;
      const f = i - Math.floor(i);
      g.setAttribute("transform", `translate(${a.x + (b.x - a.x) * f} ${a.y + (b.y - a.y) * f})`);
      g.style.opacity = cur > 0.0005 && cur < 0.9995 ? "1" : "0";
    };

    const tick = () => {
      raf = 0;
      const t = target();
      const gap = t - cur;
      // Large jumps (anchor links, reload mid-page) catch up quickly; normal scroll glides.
      cur = Math.abs(gap) * total < 0.6 ? t : cur + gap * 0.14;
      paint();
      if (cur !== t) raf = window.requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf && total && !calm.matches) raf = window.requestAnimationFrame(tick);
    };

    const measure = () => {
      const box = root.getBoundingClientRect();
      const W = box.width;
      const lg = W >= 1024;
      const cw = Math.min(W, 1680);
      const left = (W - cw) / 2;
      const rel = (e: Element) => {
        const r = e.getBoundingClientRect();
        return { top: r.top - box.top, bottom: r.bottom - box.top, cx: r.left - box.left + r.width / 2, cy: r.top - box.top + r.height / 2 };
      };
      const secs = Array.from(root.querySelectorAll<HTMLElement>("[data-line]"));
      if (!secs.length) {
        paths.forEach((p) => p.setAttribute("d", ""));
        total = 0;
        g.style.opacity = "0";
        return;
      }
      const at = (s: HTMLElement, last: boolean) => {
        const v = s.dataset.line ?? "start";
        if (!lg) return last && root.querySelector("[data-line-stop]") ? W / 2 : 12;
        if (v === "start") return left + 46;
        if (v === "end") return left + cw - 46;
        return left + parseFloat(v) * cw;
      };
      const from = root.querySelector("[data-line-start]");
      const first = rel(secs[0]);
      const start = from ? { x: rel(from).cx, y: rel(from).bottom } : { x: at(secs[0], false), y: first.top + 24 };
      const stops = secs.slice(from ? 1 : 0).map((s, i, all) => {
        const bend = lg ? s.querySelector<HTMLElement>("[data-line-bend]") : null;
        return { x: at(s, i === all.length - 1), bend: bend ? (bend.dataset.lineBend === "top" ? rel(bend).top : rel(bend).cy) : rel(s).top };
      });
      const stop = root.querySelector<HTMLElement>("[data-line-stop]");
      const end = stop ? rel(stop).top - Number(stop.dataset.lineStop || 28) : rel(secs[secs.length - 1]).bottom - 40;
      const d = build(start, stops, end);
      paths.forEach((p) => p.setAttribute("d", d));
      el.setAttribute("height", String(box.height));
      const p = track.current!;
      total = p.getTotalLength();
      const n = Math.min(900, Math.max(80, Math.round(total / 14)));
      samples = Array.from({ length: n + 1 }, (_, i) => {
        const q = p.getPointAtLength((i / n) * total);
        return { x: q.x, y: q.y };
      });
      live.current!.style.display = calm.matches ? "none" : "";
      if (calm.matches) g.style.opacity = "0";
      else {
        paint();
        wake();
      }
    };

    measure();
    cur = target();
    if (!calm.matches) paint();
    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(measure, 80);
    });
    ro.observe(root);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      ro.disconnect();
      window.removeEventListener("scroll", wake);
    };
  }, [pathname]);

  return (
    <svg ref={svg} aria-hidden="true" width="100%" height="0" className="pointer-events-none absolute start-0 top-0 z-[1] overflow-visible" fill="none">
      <path ref={track} className="stroke-thread" strokeWidth="1" />
      <path ref={live} className="stroke-jade" strokeWidth="1.5" strokeDasharray="0 1" />
      <g ref={dot} style={{ opacity: 0 }} className="transition-opacity duration-300">
        <circle r="16" className="fill-mint/20" />
        <circle r="9" className="fill-mint/35" />
        <circle r="4" className="fill-jade" />
      </g>
    </svg>
  );
}
