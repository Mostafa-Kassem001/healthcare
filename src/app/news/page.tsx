import type { Metadata } from "next";
import { PageHero } from "@/components/sections/product";
import { ArticleCard } from "@/components/sections/pages";
import { CtaBand } from "@/components/sections/CtaBand";
import { ARTICLES } from "@/content/pages";

export const metadata: Metadata = { title: "Latest News" };

export default function NewsPage() {
  const sorted = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero title="Latest News" />
      <section aria-label="Articles" data-line="start" className="container-page gutter relative z-[2] grid gap-6 py-16 lg:py-24">
        {sorted.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
      </section>
      <CtaBand primary={{ label: "Start for Free", href: "/start-for-free/" }} secondary={{ label: "Book a Demo", href: "/start-for-free/" }} />
    </>
  );
}
