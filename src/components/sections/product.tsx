import clsx from "clsx";
import { Button, type ButtonVariant } from "@/components/ui/Button";
import { Arcs, Eyebrow, Frame, Halftone, Headline, IconChip, Section, step } from "@/components/ui/primitives";
import { STATS_TITLE, type Feature, type Product, type Role } from "@/content/products";
import { asset } from "@/components/ui/asset";

/* ------------------------------------ Gradient hero ------------------------------------ */

const heroPad = "container-page px-6 sm:px-10 lg:px-20";

/** Product hero: copy on the brand gradient, the device in front of the 3D arcs, results on a card across the panel's edge. */
export function ProductHero({ product }: { product: Product }) {
  return (
    <section aria-labelledby="page-title" className="relative">
      <Frame>
        <div className={clsx(heroPad, "grid items-center gap-10 pt-32 pb-36 lg:min-h-[660px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-10 lg:pt-40 lg:pb-32")}>
          <div>
            <Headline as="h1" id="page-title" size="hero" dark>
              {product.h1}
            </Headline>
            {product.subtitle && (
              <p data-reveal="" className="mt-6 max-w-[34ch] font-display text-xl/7 font-semibold lg:text-2xl/8">
                {product.subtitle}
              </p>
            )}
            <div data-reveal="" className="mt-5 grid max-w-[56ch] gap-4 text-[17px]/[1.8rem] text-white/95">
              {product.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div data-reveal="" className="mt-8 flex flex-wrap gap-3">
              <Button href="/start-for-free/">Start for free</Button>
            </div>
          </div>
          <div className="relative">
            <Arcs className="absolute top-1/2 left-1/2 w-[125%] -translate-x-1/2 -translate-y-[58%]" />
            <div data-reveal="" className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(`/img/product-${product.visual}.webp`)} alt={`${product.name} in Clinicy, shown on a tablet`} width={1280} height={706} fetchPriority="high" className="w-full lg:w-[112%] lg:max-w-none" />
            </div>
          </div>
        </div>
      </Frame>
      <section aria-labelledby="stats-title" className="gutter container-page relative z-[3] -mt-24 max-lg:!px-5 lg:-mt-20">
        <div data-reveal="" className="rounded-panel bg-white px-3 pt-7 pb-4 shadow-card ring-1 ring-line/60 lg:px-6 lg:pt-8 lg:pb-7">
          <h2 id="stats-title" className="text-center text-xl lg:text-2xl">
            {STATS_TITLE}
          </h2>
          <dl className="mt-3 grid grid-cols-2 lg:mt-5 lg:grid-cols-4 lg:divide-x lg:divide-line rtl:lg:divide-x-reverse">
            {product.stats.map((s) => (
              <div key={s.value + s.label} className="flex flex-col-reverse items-center justify-end gap-2 border-line px-3 py-5 text-center max-lg:[&:nth-child(-n+2)]:border-b max-lg:[&:nth-child(odd)]:border-e lg:py-1">
                <dt className="text-sm/5 text-muted">{s.label}</dt>
                <dd className="font-display text-[1.625rem] leading-none font-bold tracking-[-0.03em] lg:text-[2.25rem]">
                  <span className="mb-1.5 block min-h-4 font-body text-[13px] font-light tracking-normal text-muted">{s.prefix ?? ""}</span>
                  <span className="text-brand">{s.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </section>
  );
}

/* ---------------------------------- Feature grid ---------------------------------- */

/** One ruled sheet instead of separate cards: hairlines between cells, a wash on hover. */
export function CellGrid({ items }: { items: Array<{ icon: Feature["icon"]; title: string; body?: string }> }) {
  const per = items.length % 4 === 0 ? 4 : 3;
  const gap = (per - (items.length % per)) % per;
  return (
    <ul data-inview="" className={clsx("mt-10 grid gap-px overflow-hidden rounded-panel bg-line ring-1 ring-line sm:grid-cols-2 lg:mt-14 [--gap:50ms]", per === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
      {items.map((f, i) => (
        <li key={f.title + i} className="group bg-page">
          <div data-step="rise" style={step(i)} className="relative flex h-full flex-col gap-6 p-7 lg:p-9">
            <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(160deg,transparent_30%,rgb(40_217_139/.16))] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            <IconChip name={f.icon} className="relative transition-[scale] duration-700 ease-expo group-hover:scale-110 motion-reduce:transition-none" />
            <div className="relative">
              <h3 className="text-xl lg:text-[1.375rem]">{f.title}</h3>
              {f.body && <p className="mt-2.5 text-[15px]/6 text-muted">{f.body}</p>}
            </div>
          </div>
        </li>
      ))}
      {/* The emblem in halftone completes a short last row, so the sheet stays rectangular */}
      {(items.length % 2 === 1 || (per === 3 && gap > 0)) && (
        <li
          aria-hidden="true"
          className={clsx("relative hidden overflow-hidden bg-mist", items.length % 2 === 1 && "sm:block", gap === 0 ? "lg:hidden" : "lg:block", gap === 2 && "lg:col-span-2")}
        >
          <Halftone className="absolute end-[8%] top-[14%] w-56 opacity-60" />
        </li>
      )}
    </ul>
  );
}

export function FeatureGrid({ title, features }: { title: string; features: Feature[] }) {
  return (
    <Section labelledBy="features-title" line="start">
      <Headline id="features-title">{title}</Headline>
      <CellGrid items={features} />
    </Section>
  );
}

/* ------------------------------------ Role row ------------------------------------ */

export function RoleGrid({ title, roles }: { title: string; roles: Role[] }) {
  return (
    <Section labelledBy="roles-title" line="end" tone="mist">
      <Headline id="roles-title" strong="Supercharged">
        {title}
      </Headline>
      <ul data-inview="" className={clsx("mt-10 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:gap-4", roles.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
        {roles.map((r, i) => (
          <li key={r.title} data-step="rise" style={step(i)} className="rounded-card bg-white p-6 shadow-card ring-1 ring-white lg:p-7">
            <IconChip name={r.icon} />
            <h3 className="mt-6 text-xl">{r.title}</h3>
            <p className="mt-2 text-[15px]/6 text-muted">{r.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------ Generic inner-page hero ------------------------------ */

type HeroImage = { src: string; alt: string; w: number; h: number };
type HeroAction = { label: string; href: string; variant?: ButtonVariant };

/** Inner-page hero: with a photo, or with the emblem in glass when there is none. */
export function PageHero({
  title,
  strong,
  kicker,
  subtitle,
  body,
  actions,
  image,
}: {
  title: string;
  strong?: string;
  kicker?: string;
  subtitle?: string;
  body?: string;
  actions?: HeroAction[];
  image?: HeroImage;
}) {
  return (
    <section aria-labelledby="page-title">
      <Frame>
        <div className={clsx(heroPad, "grid items-center gap-10 pt-32 pb-12 lg:pt-36", image ? "lg:min-h-[620px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 lg:pb-16" : "lg:min-h-[540px] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:pb-14")}>
          <div className="relative z-[1]">
            {kicker && (
              <Eyebrow dark className="mb-5">
                {kicker}
              </Eyebrow>
            )}
            <Headline as="h1" id="page-title" strong={strong} size={kicker ? "small" : "hero"} dark>
              {title}
            </Headline>
            {subtitle && (
              <p data-reveal="" className="mt-6 max-w-[44ch] font-display text-xl/7 font-semibold lg:text-2xl/8">
                {subtitle}
              </p>
            )}
            {body && (
              <p data-reveal="" className="mt-5 max-w-[58ch] text-lg/8 text-white/95">
                {body}
              </p>
            )}
            {actions && (
              <div data-reveal="" className="mt-8 flex flex-wrap gap-3">
                {actions.map((a) => (
                  <Button key={a.label} href={a.href} variant={a.variant === "outline" ? "onDark" : (a.variant ?? "primary")}>
                    {a.label}
                  </Button>
                ))}
              </div>
            )}
          </div>
          {image ? (
            <div className="relative">
              <Arcs className="absolute -top-[16%] -left-[24%] w-[92%]" />
              <div data-reveal="" className="relative overflow-hidden rounded-panel">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(image.src)} alt={image.alt} width={image.w} height={image.h} fetchPriority="high" data-hero-media="" className="aspect-[6/5] w-full object-cover" />
              </div>
            </div>
          ) : (
            <div data-drift="50" aria-hidden="true" className="pointer-events-none relative max-lg:absolute max-lg:-end-20 max-lg:-bottom-20 max-lg:-z-10 max-lg:w-[300px] max-lg:opacity-50">
              <div data-reveal="" className="lg:absolute lg:top-1/2 lg:right-0 lg:w-[min(110%,430px)] lg:-translate-y-[47%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset("/img/glass/ice-a.webp")} alt="" width={900} height={900} fetchPriority="high" className="w-full animate-bob motion-reduce:animate-none" />
              </div>
            </div>
          )}
        </div>
      </Frame>
    </section>
  );
}
