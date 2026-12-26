import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FeatureGrid, ProductHero, RoleGrid } from "@/components/sections/product";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBand } from "@/components/sections/CtaBand";
import { PRODUCTS, TESTIMONIAL, productBySlug } from "@/content/products";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return {};
  return { title: product.h1, description: product.subtitle ?? product.body[0] };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();

  return (
    <>
      <ProductHero product={product} />
      <FeatureGrid title="Core Features" features={product.features} />
      <RoleGrid title={product.rolesTitle} roles={product.roles} />
      <Testimonials title="What Customers Say" items={[TESTIMONIAL]} />
      <CtaBand />
    </>
  );
}
