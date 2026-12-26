import type { Metadata } from "next";
import { PageHero } from "@/components/sections/product";
import { AboutBelief, AboutJourney, AboutTeam, AboutToday, ContactCards } from "@/components/sections/pages";
import { ABOUT } from "@/content/pages";

export const metadata: Metadata = { title: ABOUT.hero.title, description: ABOUT.hero.body };

export default function AboutPage() {
  return (
    <>
      <PageHero strong="Us" title={ABOUT.hero.title} body={ABOUT.hero.body} image={ABOUT.hero.image} />
      <AboutJourney />
      <AboutToday />
      <AboutBelief />
      <AboutTeam />
      <ContactCards title={ABOUT.talk.title} />
    </>
  );
}
