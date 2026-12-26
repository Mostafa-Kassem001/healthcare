"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import clsx from "clsx";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { RollText } from "@/components/ui/RollText";
import { ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { asset } from "@/components/ui/asset";
import { CONTACT, MEGA_MENU, MEGA_PROMO, PRIMARY_NAV, type MenuItem } from "@/content/site";

// TODO(content): app login URL and Arabic locale route are not in the design.
const LOGIN_URL: string | null = null;

const trim = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

const navItem = "inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 font-display text-[15px] font-medium whitespace-nowrap transition-colors duration-300 xl:px-4";

function MenuRow({ item, pathname, onNavigate, className }: { item: MenuItem; pathname: string; onNavigate: () => void; className?: string }) {
  const cls = clsx("flex items-center gap-3 rounded-xl px-2.5 text-[15px]", className);
  if (!item.href) {
    return (
      <span className={clsx(cls, "text-muted")} aria-disabled="true" title="Coming soon">
        <Icon name={item.icon} size={18} className="shrink-0 text-dim" />
        {item.label}
      </span>
    );
  }
  const current = trim(item.href) === trim(pathname);
  return (
    <Link href={item.href} onClick={onNavigate} aria-current={current ? "page" : undefined} className={clsx(cls, "group/row transition-colors duration-300 hover:bg-tint hover:text-accent", current && "bg-tint font-medium text-accent")}>
      <Icon name={item.icon} size={18} className="shrink-0 text-teal transition-transform duration-500 ease-expo group-hover/row:translate-x-0.5 motion-reduce:transition-none" />
      {item.label}
    </Link>
  );
}

/**
 * White floating pill inside the first panel, as in the Figma file: logo at the
 * start, links in the middle, language, log in and call to action at the end.
 *  - scrolling down slides it away (−120%), scrolling up brings it back
 *  - Products opens inside the pill itself, which grows down while the page
 *    behind it blurs; opens on hover or click, closes on leave, Escape or click-away
 *  - below 1024px: full-screen light menu
 */
export function Header() {
  const pathname = usePathname();
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [products, setProducts] = useState(false);
  const [bar, setBar] = useState<"top" | "hidden" | "shown">("top");
  const megaToggle = useRef<HTMLButtonElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const mobileClose = useRef<HTMLButtonElement>(null);
  const leave = useRef(0);
  const hoverAt = useRef(0);

  useEffect(() => {
    setMega(false);
    setMobile(false);
  }, [pathname]);

  useGSAP(() => {
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: ({ scroll, direction }) => {
        const next = scroll() < 80 ? "top" : direction === 1 ? "hidden" : "shown";
        setBar((prev) => (prev === next ? prev : next));
        if (next === "hidden") setMega(false);
      },
    });
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mega) {
        setMega(false);
        megaToggle.current?.focus();
      }
      if (mobile) {
        setMobile(false);
        mobileToggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    const t = mobile ? window.setTimeout(() => mobileClose.current?.focus({ preventScroll: true }), 120) : 0;
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, [mega, mobile]);

  const mouse = (e: PointerEvent, open: boolean) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(leave.current);
    if (open) {
      if (!mega) hoverAt.current = Date.now();
      setMega(true);
    } else leave.current = window.setTimeout(() => setMega(false), 160);
  };

  const link = (n: (typeof PRIMARY_NAV)[number]) =>
    n.mega ? (
      <li key={n.label} onPointerEnter={(e) => mouse(e, true)}>
        <button
          ref={megaToggle}
          type="button"
          aria-expanded={mega}
          aria-controls="mega-menu"
          // A click right after hover opened it should not close it again.
          onClick={() => setMega((v) => (v && Date.now() - hoverAt.current < 500 ? true : !v))}
          className={clsx(navItem, "cursor-pointer", mega || pathname.startsWith("/products") ? "bg-mint/25" : "hover:bg-mint/15")}
        >
          <RollText>{n.label}</RollText>
          <Icon name="chevron-down" size={16} className={clsx("text-teal transition-transform duration-500 ease-expo motion-reduce:transition-none", mega && "rotate-180")} />
        </button>
      </li>
    ) : (
      <li key={n.label}>
        {n.href ? (
          <Link href={n.href} aria-current={trim(pathname) === trim(n.href) ? "page" : undefined} className={clsx(navItem, "hover:bg-mint/15 aria-[current=page]:bg-mint/25")}>
            <RollText>{n.label}</RollText>
          </Link>
        ) : (
          <span className={clsx(navItem, "text-muted")} aria-disabled="true" title="Coming soon">
            {n.label}
          </span>
        )}
      </li>
    );

  return (
    <>
      {/* Page behind the open menu */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setMega(false)}
        className={clsx("fixed inset-0 z-40 hidden cursor-default bg-page/50 backdrop-blur-xl transition-[opacity,visibility] duration-500 motion-reduce:transition-none lg:block", mega ? "visible opacity-100" : "invisible opacity-0")}
      />

      <header
        data-state={mega || mobile ? "open" : bar}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 transition-transform duration-700 ease-expo data-[state=hidden]:-translate-y-[130%] data-[state=shown]:-translate-y-2 has-[:focus-visible]:translate-y-0 motion-reduce:transition-none lg:px-9 lg:pt-9 lg:data-[state=shown]:-translate-y-5"
      >
        <div
          onPointerLeave={(e) => mouse(e, false)}
          onPointerEnter={() => window.clearTimeout(leave.current)}
          className={clsx(
            "pointer-events-auto mx-auto max-w-[145rem] overflow-hidden rounded-[2.25rem] bg-white/95 backdrop-blur-xl transition-shadow duration-500",
            bar !== "top" || mega ? "shadow-float" : "shadow-[0_10px_32px_rgb(6_62_60/0.08)]",
          )}
        >
          <div className="flex h-[60px] items-center justify-between ps-5 pe-1.5 lg:h-[74px] lg:ps-7 lg:pe-[11px]">
            <Link href="/" aria-label="Clinicy — home" className="text-jade">
              <Logo className="h-7 lg:h-[34px]" />
            </Link>
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-0.5 xl:gap-2">{PRIMARY_NAV.map(link)}</ul>
            </nav>
            <div className="flex items-center gap-2 xl:gap-3">
              <span className="hidden items-center gap-2 px-2 font-display text-[15px] font-medium min-[1200px]:inline-flex" lang="en">
                <Icon name="globe" size={18} className="text-teal" />
                English
              </span>
              {LOGIN_URL ? (
                <a href={LOGIN_URL} className="hidden h-[52px] items-center rounded-full px-6 font-display text-[15px] font-semibold ring-1 ring-line transition-shadow duration-300 ring-inset hover:ring-jade min-[1200px]:inline-flex">
                  Log In
                </a>
              ) : (
                <span className="hidden h-[52px] items-center rounded-full px-6 font-display text-[15px] font-semibold whitespace-nowrap ring-1 ring-line ring-inset min-[1200px]:inline-flex">Log In</span>
              )}
              <Button href="/start-for-free/" className="max-lg:hidden">
                Start for free
              </Button>
              <button
                ref={mobileToggle}
                type="button"
                aria-expanded={mobile}
                aria-controls="mobile-menu"
                aria-label="Open menu"
                onClick={() => setMobile(true)}
                className="grid size-12 cursor-pointer place-items-center rounded-full lg:hidden"
              >
                <span aria-hidden="true" className="grid gap-[7px]">
                  <i className="block h-[1.5px] w-6 rounded bg-ink" />
                  <i className="block h-[1.5px] w-6 rounded bg-ink" />
                </span>
              </button>
            </div>
          </div>

          {/* Products panel: the pill grows to hold it */}
          <div id="mega-menu" inert={!mega} aria-hidden={!mega} className={clsx("hidden transition-[grid-template-rows] duration-700 ease-expo motion-reduce:transition-none lg:grid", mega ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
            <div className="min-h-0 overflow-hidden">
              <div className="max-h-[calc(100dvh-100px)] overflow-y-auto scrollbar-none">
                <div className="grid grid-cols-[1.6fr_1.2fr_1fr] gap-3 p-3 pt-1 xl:grid-cols-[1.6fr_1.2fr_1fr_1.2fr]">
                  {MEGA_MENU.map((g, gi) => (
                    <nav key={g.title} aria-label={g.title} className={clsx("rounded-[1.625rem] bg-mist p-5 transition-[opacity,translate] duration-700 ease-expo motion-reduce:transition-none xl:p-6", mega ? "opacity-100" : "translate-y-5 opacity-0")} style={{ transitionDelay: mega ? `${80 + gi * 60}ms` : "0ms" }}>
                      <div className="flex min-h-12 items-center gap-3 px-1">
                        <span className="bg-chip grid size-12 shrink-0 place-items-center rounded-[0.875rem] text-white">
                          <Icon name={g.icon} size={23} />
                        </span>
                        <div>
                          <p className="font-display text-lg/6 font-semibold tracking-[-0.02em] whitespace-nowrap xl:text-xl/6">{g.title}</p>
                          <span aria-hidden="true" className="mt-2 block h-[3px] w-9 rounded bg-jade" />
                        </div>
                      </div>
                      <ul className={clsx("mt-4 grid gap-x-3", gi === 0 && "grid-flow-col grid-rows-5")}>
                        {g.items.map((it) => (
                          <li key={it.label}>
                            <MenuRow item={it} pathname={pathname} onNavigate={() => setMega(false)} className="h-[42px]" />
                          </li>
                        ))}
                      </ul>
                    </nav>
                  ))}
                  <aside aria-label={MEGA_PROMO.title} className={clsx("bg-brand relative isolate hidden min-h-[360px] flex-col justify-end overflow-hidden rounded-[1.625rem] p-6 text-white transition-[opacity,translate] duration-700 ease-expo motion-reduce:transition-none xl:flex", mega ? "opacity-100 delay-[260ms]" : "translate-y-5 opacity-0")}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset("/img/glass/ice-a.webp")} alt="" width={760} height={760} loading="lazy" className="absolute -end-4 -top-5 -z-10 w-[215px]" />
                    <p className="font-display text-2xl font-semibold tracking-[-0.02em]">{MEGA_PROMO.title}</p>
                    <p className="mt-2 text-sm/6 text-white/90">{MEGA_PROMO.body}</p>
                    <div className="mt-5 flex">
                      <Button href="/products/">All products</Button>
                    </div>
                  </aside>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Phone / tablet menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!mobile}
        aria-hidden={!mobile}
        className={clsx(
          "fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-page px-5 pb-10 transition-[opacity,visibility,translate] duration-500 ease-expo motion-reduce:transition-none lg:hidden",
          mobile ? "visible translate-y-0 opacity-100" : "invisible -translate-y-4 opacity-0",
        )}
      >
        <div className="sticky top-0 z-10 flex h-[74px] shrink-0 items-center justify-between bg-page">
          <Link href="/" onClick={() => setMobile(false)} aria-label="Clinicy — home" className="text-jade">
            <Logo className="h-7" />
          </Link>
          <button
            ref={mobileClose}
            type="button"
            aria-label="Close menu"
            onClick={() => {
              setMobile(false);
              mobileToggle.current?.focus();
            }}
            className="-me-2 grid size-12 cursor-pointer place-items-center rounded-full"
          >
            <Icon name="close" size={24} />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className="divide-y divide-line border-b border-line">
            {[...PRIMARY_NAV, { label: "Start for Free", href: "/start-for-free/", mega: false }].map((n) => (
              <li key={n.label}>
                {n.mega ? (
                  <>
                    <button type="button" aria-expanded={products} aria-controls="mobile-products" onClick={() => setProducts((v) => !v)} className="flex h-[68px] w-full cursor-pointer items-center justify-between text-start font-display text-xl font-semibold">
                      {n.label}
                      <span className="grid size-10 place-items-center rounded-full ring-1 ring-line">
                        <Icon name="chevron-down" size={18} className={clsx("text-teal transition-transform duration-500 ease-expo motion-reduce:transition-none", products && "rotate-180")} />
                      </span>
                    </button>
                    <div id="mobile-products" inert={!products} className={clsx("grid transition-[grid-template-rows] duration-500 ease-expo motion-reduce:transition-none", products ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                      <div className="min-h-0 overflow-hidden">
                        <Link href="/products/" onClick={() => setMobile(false)} className="flex h-11 items-center gap-2 text-[15px] font-medium text-accent">
                          All products <Icon name="arrow-right" size={18} className="rtl:-scale-x-100" />
                        </Link>
                        {MEGA_MENU.slice(0, 2).map((g) => (
                          <div key={g.title} className="pb-5">
                            <p className="pt-2 pb-1 font-display text-sm font-semibold text-muted">{g.title}</p>
                            <ul>
                              {g.items.map((it) => (
                                <li key={it.label}>
                                  <MenuRow item={it} pathname={pathname} onNavigate={() => setMobile(false)} className="-ms-2.5 h-11" />
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : n.href ? (
                  <Link href={n.href} onClick={() => setMobile(false)} aria-current={trim(pathname) === trim(n.href) ? "page" : undefined} className="flex h-[68px] items-center justify-between font-display text-xl font-semibold aria-[current=page]:text-accent">
                    {n.label}
                    <Icon name="arrow-up-right" size={20} className="me-2.5 text-teal rtl:-scale-x-100" />
                  </Link>
                ) : (
                  <span className="flex h-[68px] items-center font-display text-xl font-semibold text-muted" aria-disabled="true">
                    {n.label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 grid grid-cols-2 overflow-hidden rounded-full bg-tint text-[13px]">
          <a href={CONTACT.email.href} className="flex h-12 min-w-0 items-center justify-center gap-1.5 px-2 active:bg-mint/30">
            <Icon name="mail" size={17} className="shrink-0 text-teal" />
            <span className="truncate">{CONTACT.email.label}</span>
          </a>
          <a href={CONTACT.phone.href} className="flex h-12 min-w-0 items-center justify-center gap-2 border-s border-white px-3 active:bg-mint/30">
            <Icon name="phone" size={17} className="shrink-0 text-teal" />
            <bdi dir="ltr" className="truncate">
              {CONTACT.phone.label}
            </bdi>
          </a>
        </div>
        <Button href="/start-for-free/" className="mt-6 self-center">
          Start for free
        </Button>
        <p className="mt-8 flex items-center justify-center gap-6 text-[15px] text-muted">
          <span className="inline-flex items-center gap-1.5" lang="en">
            <Icon name="globe" size={17} /> English
          </span>
          <span>Log In</span>
        </p>
      </div>
    </>
  );
}
