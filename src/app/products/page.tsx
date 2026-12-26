import type { Metadata } from "next";
import { PageHero } from "@/components/sections/product";
import { FocusRows } from "@/components/sections/FocusRows";
import { CtaBand } from "@/components/sections/CtaBand";
import { Headline, Section } from "@/components/ui/primitives";
import { PRODUCTS_PAGE } from "@/content/site";
import { productHref } from "@/content/products";

export const metadata: Metadata = {
  title: PRODUCTS_PAGE.hero.title,
  description: PRODUCTS_PAGE.hero.subtitle,
};

const LINE = ["start", "end", "start"] as const;
const TONE = ["page", "mist", "page"] as const;
const STRONG = ["Suite", "ERP", "Engagement Tools"] as const;

export default function ProductsPage() {
  const { hero, groups } = PRODUCTS_PAGE;
  return (
    <>
      <PageHero title={hero.title} subtitle={hero.subtitle} body={hero.body} actions={[hero.primary, { ...hero.secondary, variant: "outline" }]} />
      {groups.map((g, gi) => (
        <Section key={g.title} labelledBy={`group-${gi}`} line={LINE[gi]} tone={TONE[gi]}>
          <div className="mb-10 grid items-end gap-5 lg:mb-14 lg:grid-cols-2 lg:gap-20">
            <Headline id={`group-${gi}`} strong={STRONG[gi]}>
              {g.title}
            </Headline>
            <p data-scroll-reveal="" className="max-w-[52ch] text-lg/8 text-muted">
              {g.body}
            </p>
          </div>
          {/* The live site marks every module "Coming Soon"; kept as in the source. */}
          <FocusRows rows={g.cards.map((c) => ({ title: c.title, body: c.body, href: productHref(c.slug), link: c.link, icon: c.icon, soon: true }))} />
        </Section>
      ))}
      <CtaBand />
    </>
  );
}
