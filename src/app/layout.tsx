import type { Metadata, Viewport } from "next";
import "@fontsource-variable/rethink-sans";
import "@fontsource-variable/alexandria";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Dock } from "@/components/layout/Dock";
import { Intro } from "@/components/motion/Intro";
import { JourneyLine } from "@/components/motion/JourneyLine";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export const metadata: Metadata = {
  metadataBase: new URL("https://clinicy.com.sa"),
  title: { default: "Clinicy — The All-in-One Digital Platform for Modern Clinics", template: "%s | Clinicy" },
  description: "The All-in-One Digital Platform for Modern Clinics in Saudi Arabia.",
  openGraph: { siteName: "Clinicy", type: "website", locale: "en_SA" },
};

export const viewport: Viewport = { themeColor: "#03C595", width: "device-width", initialScale: 1 };

/**
 * Runs before first paint (and guarantees content is never left hidden:
 * if the motion layer has not loaded after 4s, the `js` class is removed).
 *
 *  - `js`         → lets CSS hide to-be-animated elements only when JS is available
 *  - `intro-skip` → the intro curtain already played in this browser session
 */
const BOOT = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('clinicy:intro-played')==='1')d.classList.add('intro-skip')}catch(e){}setTimeout(function(){if(!window.__clinicyMotion)d.classList.remove('js')},4000)})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <Intro />
        <Header />
        <div className="relative">
          <JourneyLine />
          <main id="main">{children}</main>
        </div>
        <Footer />
        <Dock />
        <ScrollReveal />
      </body>
    </html>
  );
}
