"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import clsx from "clsx";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ComingSoon } from "@/components/ui/primitives";
import { useFocusIndex } from "@/components/motion/useFocusIndex";

export type FocusRow = {
  title: string;
  body?: string;
  href: string | null;
  link?: string;
  icon: IconName;
  soon?: boolean;
};

/**
 * Full-width rows where the one at the reading position is in colour and the
 * rest are quiet (reference: healthus.ai "Who we help"). Hover and keyboard
 * focus also bring a row forward. All text stays readable at every moment.
 */
export function FocusRows({ rows }: { rows: ReadonlyArray<FocusRow> }) {
  const list = useRef<HTMLUListElement>(null);
  const scrolled = useFocusIndex(list);
  const [held, setHeld] = useState<number | null>(null);
  const active = held ?? scrolled;

  return (
    <ul ref={list} className="border-t border-line" onPointerLeave={() => setHeld(null)}>
      {rows.map((r, i) => {
        const on = i === active;
        const T = "h3";
        const inner = (
          <>
            <span className={clsx("relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-[1.125rem] bg-tint transition-colors duration-500 lg:size-[72px]", on ? "text-white" : "text-accent")}>
              <span aria-hidden="true" className={clsx("bg-chip absolute inset-0 transition-opacity duration-500", on ? "opacity-100" : "opacity-0")} />
              <Icon name={r.icon} size={28} className="relative" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <T className={clsx("text-[1.375rem] transition-colors duration-500 lg:text-[2rem]", on ? "text-accent" : "text-muted")}>{r.title}</T>
                {r.soon && <ComingSoon />}
              </span>
              {r.body && <span className={clsx("mt-2 block max-w-[72ch] text-[15px]/6 transition-colors duration-500", on ? "text-ink" : "text-muted")}>{r.body}</span>}
            </span>
            {r.href && (
              <span className="hidden shrink-0 items-center gap-4 sm:flex">
                {r.link && <span className={clsx("hidden text-[15px] font-medium text-accent transition-[opacity,translate] duration-700 ease-expo motion-reduce:transition-none xl:block", on ? "opacity-100" : "translate-x-3 opacity-0")}>{r.link}</span>}
                <svg viewBox="0 0 56 28" aria-hidden="true" className={clsx("w-10 transition-[color,translate] duration-700 ease-expo motion-reduce:transition-none lg:w-14 rtl:-scale-x-100", on ? "translate-x-0 text-accent" : "-translate-x-2 text-thread")} fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M0 14h54M42 2l12 12-12 12" />
                </svg>
              </span>
            )}
          </>
        );
        const cls = "flex items-center gap-5 py-5 pe-1 sm:gap-8 lg:min-h-[136px] lg:py-6 lg:ps-8 lg:pe-6";
        return (
          <li key={r.title} data-scroll-reveal="" onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(i)} onFocus={() => setHeld(i)} onBlur={() => setHeld(null)} className="relative border-b border-line">
            <span aria-hidden="true" className={clsx("absolute inset-0 bg-[linear-gradient(90deg,transparent,var(--color-tint))] transition-opacity duration-700", on ? "opacity-100" : "opacity-0")} />
            {r.href ? (
              <Link href={r.href} className={clsx(cls, "relative")}>
                {inner}
              </Link>
            ) : (
              <div className={clsx(cls, "relative")}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
