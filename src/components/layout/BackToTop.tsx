"use client";

import { Icon } from "@/components/ui/Icon";

export function BackToTop() {
  return (
    <button type="button" onClick={() => window.scrollTo({ top: 0 })} className="group inline-flex h-11 cursor-pointer items-center gap-3 text-white">
      Back to top
      <span className="grid size-9 place-items-center rounded-full ring-1 ring-white/30 transition-colors duration-300 group-hover:bg-mint group-hover:text-ink">
        <Icon name="arrow-right" size={16} className="-rotate-90" />
      </span>
    </button>
  );
}
