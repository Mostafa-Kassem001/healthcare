import type { Metadata } from "next";
import { PageHero } from "@/components/sections/product";
import { StartIncluded, StartSteps, StartTrial } from "@/components/sections/pages";
import { LeadForm } from "@/components/sections/LeadForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { Section } from "@/components/ui/primitives";
import { START } from "@/content/pages";

export const metadata: Metadata = { title: START.hero.title, description: START.hero.subtitle };

export default function StartForFreePage() {
  return (
    <>
      <PageHero strong="with Clinicy" title={START.hero.title} subtitle={START.hero.subtitle} body={START.hero.body} image={START.hero.image} />
      <StartIncluded />
      <StartTrial />
      <Section labelledBy="steps-title" line={0.5} className="grid gap-12 lg:grid-cols-2 lg:gap-32">
        <StartSteps />
        <LeadForm />
      </Section>
      <CtaBand {...START.cta} />
    </>
  );
}
