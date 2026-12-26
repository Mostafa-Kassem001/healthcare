import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

export type ButtonVariant = "primary" | "outline" | "onDark";

const BASE = "btn inline-flex h-[52px] items-center justify-between gap-2.5 rounded-full ps-5 pe-1.5 sm:gap-3.5 sm:ps-6 font-display text-[15px] font-semibold whitespace-nowrap";
const VARIANT: Record<ButtonVariant, string> = {
  primary: "bg-button text-ink",
  outline: "btn-outline bg-white text-ink ring-1 ring-line ring-inset",
  onDark: "btn-outline bg-white/10 text-white ring-1 ring-white/45 ring-inset",
};
const KNOB: Record<ButtonVariant, string> = {
  primary: "bg-white text-ink",
  outline: "bg-tint text-ink",
  onDark: "bg-white text-ink",
};

export const buttonClass = (variant: ButtonVariant = "primary", className?: string) => clsx(BASE, VARIANT[variant], className);

/** Round arrow at the end of a pill button. */
export function Knob({ variant = "primary", className }: { variant?: ButtonVariant; className?: string }) {
  return (
    <span aria-hidden="true" className={clsx("knob grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-500", KNOB[variant], className)}>
      <Icon name="arrow-up-right" size={18} className="rtl:-scale-x-100" />
    </span>
  );
}

type Props = { href: string; children: ReactNode; variant?: ButtonVariant; className?: string; external?: boolean };

/**
 * Pill call-to-action with the arrow knob from the Figma file. Ink on mint:
 * 8:1 contrast (white on mint was 1.9:1). 52px high.
 */
export function Button({ href, children, variant = "primary", className, external }: Props) {
  const inner = (
    <>
      {children}
      <Knob variant={variant} />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener" className={buttonClass(variant, className)}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={buttonClass(variant, className)}>
      {inner}
    </Link>
  );
}

/** Text link with an underline that grows from the start edge on hover. */
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={clsx(
        "knob-host relative inline-flex items-center gap-2 py-1 font-display text-base font-semibold text-accent",
        "before:absolute before:start-0 before:bottom-0 before:h-px before:w-full before:origin-left before:scale-x-0 before:bg-current before:transition-transform before:duration-500 before:ease-expo hover:before:scale-x-100 motion-reduce:before:transition-none rtl:before:origin-right",
        className,
      )}
    >
      {children}
      <span className="knob">
        <Icon name="arrow-up-right" size={18} className="rtl:-scale-x-100" />
      </span>
    </Link>
  );
}
