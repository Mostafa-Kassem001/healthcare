"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { CONTACT } from "@/content/site";

/**
 * Quick contact. Desktop: small vertical pill at the bottom end corner.
 * Phone: bottom bar with call, start and email. Appears after the first screen
 * and steps aside when the footer (which holds the same details) is reached.
 */
export function Dock() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const f = document.querySelector("footer")?.getBoundingClientRect().top ?? Infinity;
      setShow(window.scrollY > window.innerHeight * 0.5 && f > window.innerHeight * 0.75);
    };
    const on = () => {
      if (!raf) raf = window.requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
    };
  }, []);

  const side = "grid place-items-center gap-0.5 text-center text-[11px]/none font-medium lg:size-12 lg:rounded-full lg:bg-white lg:text-accent lg:shadow-float lg:transition-colors lg:duration-300 lg:hover:bg-tint";
  return (
    <nav
      aria-label="Quick contact"
      inert={!show}
      className={clsx(
        "fixed inset-x-2 bottom-2 z-30 grid grid-cols-[64px_1fr_64px] items-center gap-1 rounded-[1.5rem] border border-white bg-page/90 p-2 shadow-float backdrop-blur-xl transition-[opacity,translate] duration-700 ease-expo motion-reduce:transition-none",
        "lg:inset-x-auto lg:end-6 lg:bottom-6 lg:grid-cols-1 lg:gap-2.5 lg:rounded-full",
        show ? "opacity-100" : "translate-y-8 opacity-0",
      )}
    >
      <a href={CONTACT.phone.href} className={side} aria-label={`Call us: ${CONTACT.phone.label}`}>
        <Icon name="phone" size={18} className="text-teal" />
        <span className="lg:hidden">Call us</span>
      </a>
      <Link href="/start-for-free/" className="bg-button flex h-12 items-center justify-center gap-2 rounded-2xl text-[15px] font-medium text-ink lg:size-12 lg:rounded-full" aria-label="Start for free">
        <Icon name="trending-up" size={19} />
        <span className="lg:hidden">Start for free</span>
      </Link>
      <a href={CONTACT.email.href} className={side} aria-label={`Email us: ${CONTACT.email.label}`}>
        <Icon name="mail" size={18} className="text-teal" />
        <span className="lg:hidden">Email</span>
      </a>
    </nav>
  );
}
