import type { CSSProperties } from "react";

/** Soft light specks drifting around the glass emblem. Transform/opacity only. */
const SPECKS = [
  [7, 22, 10, 0], [12, 58, 6, -4], [16, 38, 14, -9], [21, 74, 7, -2], [26, 16, 8, -6], [31, 48, 5, -11], [36, 82, 9, -3], [63, 14, 7, -8],
  [68, 66, 12, -5], [73, 34, 6, -1], [78, 80, 8, -10], [83, 20, 13, -7], [88, 54, 7, -12], [93, 36, 10, -4], [96, 72, 6, -9], [44, 8, 5, -6],
] as const;

export function Sparkles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
      {SPECKS.map(([x, y, s, d], i) => (
        <span
          key={i}
          className="speck absolute rounded-full"
          style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, animationDelay: `${d}s`, background: i % 3 ? "rgb(110 240 200 / .75)" : "rgb(250 255 215 / .95)", filter: `blur(${s > 9 ? 3 : 1}px)` } as CSSProperties}
        />
      ))}
    </div>
  );
}
