import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { EMBLEM_ARCS } from "./Logo";
import { asset } from "./asset";

/** Round gradient icon chip. */
export function IconChip({ name, className, size = 24 }: { name: IconName; className?: string; size?: number }) {
  return (
    <span className={clsx("bg-chip grid size-12 shrink-0 place-items-center rounded-full text-white", className)}>
      <Icon name={name} size={size} />
    </span>
  );
}

export function ComingSoon({ className }: { className?: string }) {
  return (
    <span className={clsx("inline-flex h-7 items-center rounded-full bg-tint px-3 font-display text-xs font-semibold whitespace-nowrap text-accent", className)}>
      Coming Soon
    </span>
  );
}

/**
 * Brand 3D arcs artwork. Decorative. Rule from the Figma file: it sits behind
 * the visual or in a corner, never behind running copy.
 */
export function Arcs({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset("/img/arcs.png")} alt="" width={703} height={456} className={clsx("pointer-events-none max-w-none select-none", className)} />
  );
}

/** Page-wide rounded panel with a small margin around it: heroes, call to action, footer. */
export function Frame({ children, className, tone = "brand" }: { children: ReactNode; className?: string; tone?: "brand" | "ink" }) {
  return (
    <div className="frame-gap">
      <div className={clsx("relative isolate mx-auto max-w-[150rem] overflow-hidden rounded-frame text-white", tone === "brand" ? "bg-brand" : "bg-ink", className)}>{children}</div>
    </div>
  );
}

/** Section label in braces: { What You Get } */
export function Eyebrow({ children, className, dark }: { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <p data-scroll-reveal="" className={clsx("text-base font-light", dark ? "text-white/65" : "text-muted", className)}>
      <span aria-hidden="true">{"{ "}</span>
      {children}
      <span aria-hidden="true">{" }"}</span>
    </p>
  );
}

/**
 * Two-weight headline: `strong` marks the part set in bold with the mint glow.
 * Defaults to the last word. A single-word title is set in bold.
 */
export function Headline({
  children,
  strong,
  as: Tag = "h2",
  id,
  className,
  dark,
  size = "section",
}: {
  children: string;
  strong?: string;
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  dark?: boolean;
  size?: "hero" | "section" | "small";
}) {
  const mark = strong ?? children.slice(children.lastIndexOf(" ") + 1);
  const at = children.lastIndexOf(mark);
  return (
    <Tag
      id={id}
      data-inview=""
      className={clsx(
        "headline",
        dark && "on-dark text-white",
        size === "hero" && "text-[clamp(2.375rem,1.2rem+5vw,4rem)] 2xl:text-[4.5rem]",
        size === "section" && "text-[clamp(2.125rem,1.4rem+2.9vw,3.75rem)] 2xl:text-[4.25rem]",
        size === "small" && "text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] !leading-[1.14]",
        className,
      )}
    >
      {children.slice(0, at)}
      <strong>{mark}</strong>
      {children.slice(at + mark.length)}
    </Tag>
  );
}

const TONE = { page: "", mist: "bg-mist" } as const;

/**
 * Full-bleed section. `line` tells the scroll line where to run through it:
 * a fraction of the page width, or the "start" / "end" rail in the gutter.
 */
export function Section({
  children,
  className,
  id,
  labelledBy,
  line,
  tone = "page",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
  line?: number | "start" | "end";
  tone?: keyof typeof TONE;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} data-line={line} className={clsx("relative overflow-x-clip", TONE[tone])}>
      <div className={clsx("container-page gutter relative z-[2] py-20 lg:py-28", className)}>{children}</div>
    </section>
  );
}

const EMBLEM_URI = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 34.6' preserveAspectRatio='none'>${EMBLEM_ARCS.map((d) => `<path d='${d}'/>`).join("")}</svg>`)}")`;

/** The emblem as a halftone dot pattern. Decorative. */
export function Halftone({ className }: { className?: string }) {
  return <span aria-hidden="true" className={clsx("halftone block aspect-[30/34.6]", className)} style={{ "--emblem": EMBLEM_URI } as CSSProperties} />;
}

/** Inline style helper for staged children. */
export const step = (i: number): CSSProperties => ({ "--i": i }) as CSSProperties;
