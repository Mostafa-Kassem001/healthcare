import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { EMBLEM_ARCS, WORDMARK } from "@/components/ui/Logo";
import { Frame, step } from "@/components/ui/primitives";
import { BackToTop } from "./BackToTop";
import { CONTACT, FOOTER, MEGA_MENU, type MenuItem } from "@/content/site";

/*
 * Figma "Footer/Desktop" (100:78) and "Footer/Mobile" (100:141): ink panel, link
 * columns, oversized wordmark (jade emblem, 55% white letters) cut off and faded
 * into the panel. Added in the final version: the letters rise one after another
 * behind a mask, and a brand glow comes up from the bottom edge.
 */

function FooterLink({ item }: { item: MenuItem }) {
  return item.href ? (
    <Link href={item.href} className="inline-block py-1 text-[15px]/6 text-white/75 transition-colors duration-300 hover:text-mint">
      {item.label}
    </Link>
  ) : (
    <span className="inline-block py-1 text-[15px]/6 text-white/75">{item.label}</span>
  );
}

function Column({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div data-scroll-reveal="" className={className}>
      <h2 className="mb-4 text-lg lg:text-xl">{title}</h2>
      {children}
    </div>
  );
}

const SOCIAL_PATHS = {
  linkedin:
    "M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.97 1.97 0 1 0 5.3 6.94 1.97 1.97 0 0 0 5.25 3ZM20.44 13.02c0-3.22-1.72-4.72-4.01-4.72a3.46 3.46 0 0 0-3.13 1.72h-.05V8.5H10V20h3.38v-5.69c0-1.5.28-2.95 2.14-2.95 1.83 0 1.86 1.71 1.86 3.05V20h3.38l-.32-6.98Z",
  x: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.2h1.7L7.4 4.7H5.58l11.1 14.5Z",
} as const;

export function Footer() {
  const [clinic, engagement, company] = MEGA_MENU;
  const list = (items: MenuItem[], cls?: string) => (
    <ul className={clsx("grid gap-1", cls)}>
      {items.map((it) => (
        <li key={it.label}>
          <FooterLink item={it} />
        </li>
      ))}
    </ul>
  );
  return (
    <footer className="pb-2 lg:pb-4">
      <Frame tone="ink">
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[62%] bg-[radial-gradient(60%_100%_at_50%_100%,rgb(3_160_140/.42),transparent)]" />
        <div className="px-6 pt-12 sm:px-10 lg:px-20 lg:pt-20">
          <div className="grid grid-cols-2 gap-x-6 gap-y-11 lg:grid-cols-[1.25fr_1.45fr_1fr_1fr_1.2fr] lg:gap-x-10">
            <Column title={FOOTER.aboutTitle} className="max-lg:col-span-2">
              <p className="max-w-[26ch] text-lg/[1.875rem] text-white/85">{FOOTER.about}</p>
              <ul className="mt-6 flex gap-3">
                {FOOTER.social.map((s) => {
                  const icon = (
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
                      <path d={SOCIAL_PATHS[s.key]} />
                    </svg>
                  );
                  const cls = "grid size-12 place-items-center rounded-full bg-white/10 text-white";
                  return (
                    <li key={s.key}>
                      {s.href ? (
                        <a href={s.href} target="_blank" rel="noopener" aria-label={s.label} className={clsx(cls, "transition-colors duration-300 hover:bg-mint hover:text-ink")}>
                          {icon}
                        </a>
                      ) : (
                        <span className={cls} role="img" aria-label={s.label}>
                          {icon}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Column>
            <Column title={clinic.title} className="max-lg:col-span-2">
              {list(clinic.items, "grid-flow-col grid-cols-2 grid-rows-5 gap-x-6")}
            </Column>
            <Column title={engagement.title}>{list(engagement.items)}</Column>
            <Column title={company.title}>{list(company.items)}</Column>
            <Column title="Contact Us" className="max-lg:col-span-2">
              <ul className="grid gap-2.5 text-base text-white/85">
                {[
                  { icon: "phone" as const, ...CONTACT.phone },
                  { icon: "mail" as const, ...CONTACT.email },
                  { icon: "message" as const, ...CONTACT.whatsapp },
                ].map((c) => {
                  const inner = (
                    <>
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-mint transition-colors duration-300 group-hover:bg-mint group-hover:text-ink">
                        <Icon name={c.icon} size={18} />
                      </span>
                      <bdi dir="ltr" className="whitespace-nowrap">
                        {c.label}
                      </bdi>
                    </>
                  );
                  return (
                    <li key={c.label}>
                      {c.href ? (
                        <a href={c.href} className="group inline-flex items-center gap-3 transition-colors duration-300 hover:text-white">
                          {inner}
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-3">{inner}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Column>
          </div>
        </div>

        {/* Oversized brand name, cut off and faded into the panel */}
        <div data-inview="" aria-hidden="true" className="relative mx-auto mt-12 aspect-[130/27] w-[88%] max-w-[1320px] overflow-hidden [--gap:55ms] [mask-image:linear-gradient(#000_30%,rgb(0_0_0/.12)_100%)] lg:mt-14">
          <svg viewBox="0 0 130 35" className="absolute inset-x-0 top-0 w-full">
            {[EMBLEM_ARCS.join(""), ...WORDMARK].map((d, i) => (
              <path key={i} d={d} data-step="letter" style={step(i)} fill={i ? "#fff" : "var(--color-jade)"} fillOpacity={i ? 0.6 : 1} />
            ))}
          </svg>
        </div>

        <div className="flex flex-col gap-4 px-6 pt-4 pb-6 text-sm text-white/75 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-20 lg:pb-7">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {FOOTER.legal.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            <p>{FOOTER.copyright}</p>
            <BackToTop />
          </div>
        </div>
      </Frame>
    </footer>
  );
}
