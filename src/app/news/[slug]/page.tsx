import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/product";
import { ArticleBody } from "@/components/sections/pages";
import { ARTICLES, articleBySlug } from "@/content/pages";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const a = articleBySlug((await params).slug);
  return a ? { title: a.title } : {};
}

export default async function ArticlePage({ params }: Params) {
  const article = articleBySlug((await params).slug);
  if (!article) notFound();
  return (
    <>
      <PageHero kicker={article.date} title={article.title} />
      <ArticleBody article={article} />
    </>
  );
}
