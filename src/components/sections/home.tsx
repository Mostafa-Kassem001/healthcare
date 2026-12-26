import Link from "next/link";
import clsx from "clsx";
import { Button, Knob } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Arcs, ComingSoon, Eyebrow, Headline, IconChip, Section, step } from "@/components/ui/primitives";
import { CountUp } from "@/components/motion/CountUp";
import { GlassLogo } from "@/components/motion/GlassLogo";
import { Sparkles } from "@/components/motion/Sparkles";
import { HOME, MEGA_MENU } from "@/content/site";
import { asset } from "@/components/ui/asset";

/* ----------------------------------- Hero ----------------------------------- */

/**
 * First screen: copy on a pale studio panel, the clinic photo beside it, and the
 * glass emblem floating in front of the seam between the two.
 */
export function HomeHero() {
  const h = HOME.hero;
  return (
    <section aria-labelledby="hero-title" className="frame-gap">
      <div className="relative mx-auto grid max-w-[150rem] gap-2 lg:h-[calc(100svh-2rem)] lg:max-h-[80rem] lg:min-h-[38rem] lg:grid-cols-2 lg:gap-3">
        <div className="bg-studio relative flex flex-col justify-end overflow-hidden rounded-frame px-6 pt-28 pb-[38vw] sm:px-10 sm:pb-44 lg:px-10 lg:pt-0 lg:pb-10 xl:px-12 xl:pb-12 2xl:px-16 2xl:pb-16">
          <Sparkles />
          <h1 id="hero-title" data-inview="" className="headline relative text-[clamp(1.875rem,9.6vw,4.5rem)] whitespace-nowrap lg:text-[min(4.25vw,7.6svh,6.5rem)]">
            <span className="block">{h.title[0]}</span>
            <span className="block">{h.title[1]}</span>
            <strong>{h.title[2]}</strong>
          </h1>
          <p data-reveal="" className="relative mt-5 max-w-[34ch] text-lg/7 text-muted lg:mt-6 xl:text-xl/8">
            {h.body}
          </p>
          <div data-reveal="" className="relative mt-7 flex flex-wrap gap-2 sm:gap-3 lg:mt-8">
            <Button href={h.primary.href}>{h.primary.label}</Button>
            <Button href={h.secondary.href} variant="outline">
              {h.secondary.label}
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="relative h-[116vw] max-h-[40rem] overflow-hidden rounded-frame bg-tint lg:h-full lg:max-h-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/img/hero-home.webp")}
              alt="Receptionist welcoming a patient at a modern clinic in Riyadh"
              width={1536}
              height={1024}
              fetchPriority="high"
              data-hero-media=""
              className="absolute inset-0 size-full object-cover object-[58%_50%] lg:object-[82%_50%]"
            />
            <div data-reveal="" className="absolute end-4 bottom-4 rounded-[1.375rem] bg-white p-5 shadow-float lg:end-6 lg:bottom-6 lg:px-6">
              <p className="font-display text-[13px] font-semibold text-muted">{h.integratedWith}</p>
              <div className="mt-3 flex items-center gap-5">
                {/* TODO(asset): ZATCA logo (vector) to be supplied; shown as text until then. */}
                <span className="font-display text-lg font-bold tracking-wide">ZATCA</span>
                <span aria-hidden="true" className="h-8 w-px bg-line" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset("/img/nphies.png")} alt="NPHIES" width={500} height={152} className="h-8 w-auto" />
              </div>
            </div>
          </div>
          {/* Positioned from the photo's edge, so the emblem always sits across the seam */}
          <div data-drift="70" className="absolute top-0 left-[32%] z-[3] w-[70vw] max-w-[26rem] -translate-x-1/2 -translate-y-1/2 lg:top-[46%] lg:left-[11.5%] lg:w-[min(37.5vw,66svh,56rem)] lg:max-w-none">
            <div data-reveal="">
              <GlassLogo />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Clients ---------------------------------- */

/** Honeycomb of client logos: 3 – 4 – 3. Percent positions of each circle's centre. */
const HIVE = [
  [27, 18], [50, 15], [73, 19],
  [13, 48], [38, 47], [62, 49], [87, 47],
  [26, 80], [50, 82], [74, 79],
] as const;

export function HomeClients() {
  const c = HOME.clientsIntro;
  return (
    <Section labelledBy="clients-title" line={0.735}>
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Headline id="clients-title" strong="Starts Here" className="mt-5">
            {HOME.future.title}
          </Headline>
          <p data-scroll-reveal="" className="mt-7 max-w-[44ch] text-lg/8 text-muted">
            {HOME.future.body[0]}
          </p>
          <div data-scroll-reveal="" className="mt-8">
            <Button href="/success-stories/">{c.cta}</Button>
          </div>
        </div>
        <ul data-inview="" data-line-start="" aria-label="Clinics using Clinicy" className="relative mx-auto aspect-[100/74] w-full max-w-[720px] [--gap:55ms]">
          {HOME.clients.map((l, i) => (
            <li key={l.file} className="absolute w-[23.5%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${HIVE[i][0]}%`, top: `${HIVE[i][1]}%` }}>
              <div data-step="pop" style={step(i)}>
                <div className="grid aspect-square animate-bob place-items-center rounded-full bg-white shadow-card ring-1 ring-line/70 motion-reduce:animate-none" style={{ animationDelay: `${-i * 0.9}s` }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(`/img/clients/${l.file}.png`)} alt={l.name} width={l.w} height={l.h} loading="lazy" className="max-h-[52%] w-auto max-w-[68%] object-contain" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* --------------------------------- One platform --------------------------------- */

export function HomePlatformIntro() {
  return (
    <Section labelledBy="intro-title" line={0.5} tone="mist">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[7.5rem]">
        <div data-scroll-reveal="" className="overflow-hidden rounded-panel">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/img/future-photo.webp")} alt="Clinician working on a laptop with the city skyline behind her" width={961} height={616} loading="lazy" data-zoom="" className="aspect-[6/5] w-full object-cover object-[54%_50%]" />
        </div>
        <div>
          <Eyebrow>Clinicy Products</Eyebrow>
          <Headline id="intro-title" strong="secure platform." size="section" className="mt-5">
            {HOME.future.body[1]}
          </Headline>
          <p data-scroll-reveal="" className="mt-7 max-w-[46ch] text-lg/8 text-muted">
            {HOME.platform.body}
          </p>
          <div data-scroll-reveal="" className="mt-8">
            <Button href="/products/">All products</Button>
          </div>
        </div>
      </div>
    </Section>
  );
}

/** Node positions on the 1200 × 640 stage: [x, y] is the box centre; `h` marks which side of the hub it joins. */
const NODES: Array<{ x: number; y: number; side: "l" | "r" | "b" }> = [
  { x: 262, y: 62, side: "l" }, { x: 140, y: 158, side: "l" }, { x: 105, y: 262, side: "l" }, { x: 140, y: 366, side: "l" }, { x: 262, y: 462, side: "l" },
  { x: 938, y: 62, side: "r" }, { x: 1060, y: 158, side: "r" }, { x: 1095, y: 262, side: "r" }, { x: 1060, y: 366, side: "r" }, { x: 938, y: 462, side: "r" },
  { x: 180, y: 598, side: "b" }, { x: 460, y: 598, side: "b" }, { x: 740, y: 598, side: "b" }, { x: 1020, y: 598, side: "b" },
];
const HUB = { x: 600, y: 262, w: 138, h: 138 };

function wire({ x, y, side }: (typeof NODES)[number], i: number) {
  if (side === "b") {
    const ex = HUB.x + [-60, -20, 20, 60][i - 10];
    const my = 530;
    const d = Math.sign(ex - x);
    return `M${x} 574V${my + 14}Q${x} ${my} ${x + d * 14} ${my}H${ex - d * 14}Q${ex} ${my} ${ex} ${my - 14}V${HUB.y + HUB.h}`;
  }
  const s = side === "l" ? 1 : -1;
  const sx = x + s * 109;
  const ey = HUB.y + (y - HUB.y) * 0.34;
  const ex = HUB.x - s * HUB.w;
  if (Math.abs(ey - y) < 4) return `M${sx} ${y}H${ex}`;
  const mx = HUB.x - s * (HUB.w + 48 + (Math.abs(y - HUB.y) > 150 ? 0 : 26));
  const v = Math.sign(ey - y);
  return `M${sx} ${y}H${mx - s * 14}Q${mx} ${y} ${mx} ${y + v * 14}V${ey - v * 14}Q${mx} ${ey} ${mx + s * 14} ${ey}H${ex}`;
}

export function HomeEcosystem() {
  const items = [...MEGA_MENU[0].items, ...MEGA_MENU[1].items];
  return (
    <Section labelledBy="eco-title" line={0.5} className="lg:!pb-24">
      <div className="lg:grid lg:grid-cols-2 lg:gap-[7.5rem]">
        <div>
          <Eyebrow>{HOME.suite.eyebrow}</Eyebrow>
          <Headline id="eco-title" strong="everything you need" className="mt-5">
            {HOME.platform.title}
          </Headline>
        </div>
        <p data-scroll-reveal="" className="mt-6 max-w-[46ch] text-lg/8 text-muted lg:mt-12">
          {HOME.platform.lead}
        </p>
      </div>

      <div data-inview="" className="relative mx-auto mt-8 max-w-[1200px] lg:mt-14 lg:h-[640px] [--gap:60ms]">
        {/* Rings around the hub */}
        <div aria-hidden="true" className="pointer-events-none absolute top-[150px] left-1/2 aspect-square w-[min(150%,1000px)] -translate-x-1/2 -translate-y-1/2 lg:top-[262px]">
          {[0, 2, 4].map((d) => (
            <span key={d} className="absolute inset-0 animate-ripple rounded-full bg-[radial-gradient(closest-side,transparent_60%,rgb(3_197_149/.13)_99%,transparent)] ring-1 ring-jade/15 motion-reduce:animate-none motion-reduce:opacity-20" style={{ animationDelay: `-${d}s` }} />
          ))}
          <span className="absolute inset-[20%] rounded-full bg-[radial-gradient(closest-side,rgb(40_217_139/.30),transparent)]" />
        </div>

        <svg aria-hidden="true" viewBox="0 0 1200 640" className="absolute inset-0 hidden size-full lg:block" fill="none">
          {NODES.map((n, i) => (
            <g key={i} strokeWidth="1.25">
              <path d={wire(n, i)} pathLength={1} strokeDasharray="1" data-step="draw" style={step(i + 3)} className="stroke-thread" />
              <path d={wire(n, i)} pathLength={1} className="pulse stroke-jade" strokeWidth="2.5" strokeLinecap="round" style={{ animationDelay: `${2 + ((i * 5) % 14) * 0.36}s` }} />
            </g>
          ))}
        </svg>

        {/* Hub: the emblem in glass */}
        <div className="relative mx-auto h-[280px] w-[280px] lg:absolute lg:top-[262px] lg:left-1/2 lg:mx-0 lg:size-[330px] lg:-translate-x-1/2 lg:-translate-y-1/2">
          <div data-step="pop" className="relative grid size-full place-items-center">
            <span aria-hidden="true" className="absolute inset-[8%] rounded-[3rem] bg-[linear-gradient(160deg,#fff,#eefaf5)] shadow-card ring-1 ring-white" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/img/glass/still-a.webp")} alt="" width={760} height={760} loading="lazy" className="relative w-[82%] animate-bob motion-reduce:animate-none" />
            <span className="sr-only">Clinicy</span>
          </div>
        </div>

        <ul className="relative mt-3 grid grid-cols-2 gap-2.5 lg:static lg:mt-0 lg:block">
          {items.map((it, i) => {
            const cls = "group relative z-[1] flex h-[52px] w-full items-center gap-2 rounded-2xl bg-white ps-2 pe-2 font-display text-[13.5px]/4 font-semibold lg:gap-3 lg:pe-3 lg:text-[15px] lg:whitespace-nowrap";
            const inner = (soon: boolean) => (
              <>
                <span className={clsx("grid size-8 shrink-0 place-items-center rounded-[0.7rem] text-white lg:size-9", soon ? "bg-dim" : "bg-chip")}>
                  <Icon name={it.icon} size={18} />
                </span>
                <span>{it.label}</span>
              </>
            );
            return (
              <li key={it.label} className="lg:absolute lg:w-[218px] lg:-translate-x-1/2 lg:-translate-y-1/2" style={{ left: `${NODES[i].x / 12}%`, top: `${NODES[i].y / 6.4}%` }}>
                <div data-step="pop" style={step(i + 1)}>
                  {it.href ? (
                    <Link href={it.href} className={clsx(cls, "shadow-float ring-1 ring-line transition-[translate,box-shadow,color] duration-500 ease-expo hover:-translate-y-1 hover:text-accent hover:ring-jade motion-reduce:transition-none")}>
                      {inner(false)}
                    </Link>
                  ) : (
                    <span className={clsx(cls, "border border-dashed border-thread text-muted")} aria-disabled="true" title="Coming soon">
                      {inner(true)}
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

/* --------------------------- Patient engagement (bento) --------------------------- */

/** Bento from the Figma file: gradient feature card with the 3D arcs, two smaller cards beside it. */
export function HomeEngagement() {
  const e = HOME.engagement;
  return (
    <Section labelledBy="engagement-title" line="start">
      <Headline id="engagement-title" strong="Engagement Tools" className="text-center">
        {e.title}
      </Headline>
      <div data-inview="" className="mt-9 grid gap-3 lg:mt-14 lg:grid-cols-[minmax(0,60fr)_minmax(0,40fr)] lg:gap-5 [--gap:110ms]">
        <article data-step="rise" style={step(0)} className="bg-brand knob-host group relative isolate flex min-h-[460px] flex-col overflow-hidden rounded-panel p-6 text-white lg:min-h-[520px] lg:p-10">
          <Arcs className="absolute -end-10 bottom-0 -z-10 w-[330px] transition-[rotate,translate] duration-[1400ms] ease-expo group-hover:-translate-y-3 group-hover:rotate-2 motion-reduce:transition-none lg:end-[-44px] lg:bottom-6 lg:w-[72%] lg:max-w-[600px]" />
          <span className="self-start rounded-full border border-white/35 bg-white/15 px-3.5 py-1.5 font-display text-[13px] font-semibold">{e.featured.tag}</span>
          <h3 className="mt-5 text-[1.75rem] lg:text-[2.5rem]">{e.featured.title}</h3>
          <p className="mt-2.5 max-w-[30ch] text-lg text-white/90">{e.featured.body}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/img/product-claims.webp")}
            alt="Clinicy running on a tablet"
            width={1280}
            height={706}
            loading="lazy"
            className="pointer-events-none my-auto w-[112%] max-w-none self-center transition-[translate,scale] duration-[1200ms] ease-expo group-hover:-translate-y-2 group-hover:scale-[1.02] motion-reduce:transition-none lg:absolute lg:end-[-3%] lg:bottom-9 lg:my-0 lg:w-[68%]"
          />
          <Link href={e.featured.cta.href} className="mt-6 inline-flex items-center gap-3 self-start font-display text-[15px] font-semibold after:absolute after:inset-0 lg:mt-auto">
            <Knob variant="onDark" className="size-12" />
            {e.featured.cta.label}
          </Link>
        </article>

        <div className="grid gap-3 lg:gap-5">
          <article data-step="rise" style={step(1)} className="relative isolate flex min-h-[220px] flex-col justify-between gap-6 overflow-hidden rounded-panel bg-tint p-6 lg:p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/img/glass/still-a.webp")} alt="" width={760} height={760} loading="lazy" className="absolute -end-3 -bottom-[4.5rem] -z-10 w-[210px] lg:-bottom-20 lg:w-[250px]" />
            <div className="flex items-center justify-between">
              <IconChip name="smartphone" />
              <ComingSoon className="bg-white" />
            </div>
            <div>
              <p className="font-display text-[13px] font-semibold text-muted">{e.patientApp.tag}</p>
              <h3 className="mt-1.5 text-2xl lg:text-[1.75rem]">{e.patientApp.title}</h3>
            </div>
          </article>

          <article data-step="rise" style={step(2)} className="knob-host group relative flex min-h-[220px] flex-col justify-between gap-6 rounded-panel bg-white p-6 ring-1 ring-line transition-shadow duration-500 hover:shadow-card hover:ring-thread lg:p-8">
            <div className="flex items-center justify-between">
              <IconChip name="megaphone" />
              <Knob className="size-12 bg-ink !text-white group-hover:bg-accent" />
            </div>
            <div>
              <p className="font-display text-[13px] font-semibold text-muted">{e.campaigns.tag}</p>
              <h3 className="mt-1.5 text-2xl lg:text-[1.75rem]">
                <Link href={e.campaigns.href} className="after:absolute after:inset-0">
                  {e.campaigns.title}
                </Link>
              </h3>
              <p className="mt-2 text-muted">{e.campaigns.body}</p>
            </div>
          </article>
        </div>
      </div>
    </Section>
  );
}

/* --------------------------------- Value metrics --------------------------------- */

function Riyal({ className }: { className?: string }) {
  // Official Saudi Riyal symbol (SAMA). Read out as "SAR" by assistive tech.
  return (
    <svg viewBox="0 0 43 48" role="img" aria-label="SAR" className={className} fill="currentColor">
      <path d="M26.7291 42.5225C25.9628 44.2219 25.4562 46.066 25.2621 47.9999L41.4804 44.5524C42.2467 42.8534 42.753 41.0089 42.9474 39.075L26.7291 42.5225Z" />
      <path d="M41.4804 34.2238C42.2468 32.5248 42.7534 30.6803 42.9474 28.7464L30.3139 31.4333V26.268L41.48 23.8951C42.2464 22.1962 42.753 20.3516 42.947 18.4177L30.3135 21.1024V2.52648C28.3777 3.6134 26.6585 5.06021 25.2609 6.76682V22.1767L20.2084 23.2506V0C18.2725 1.08654 16.5533 2.53374 15.1558 4.24034V24.3242L3.85065 26.7265C3.08427 28.4254 2.57729 30.27 2.38283 32.2039L15.1558 29.4894V35.9942L1.46706 38.9031C0.700674 40.602 0.19408 42.4466 0 44.3805L14.3283 41.3356C15.4947 41.093 16.4972 40.4034 17.1489 39.4544L19.7767 35.5586V35.5579C20.0494 35.1548 20.2084 34.6688 20.2084 34.1454V28.4155L25.2609 27.3416V37.6721L41.48 34.223L41.4804 34.2238Z" />
    </svg>
  );
}

/** Five results on one card. The scroll line runs along its top edge, through a dot above each figure. */
export function HomeMetrics() {
  const m = HOME.metrics;
  return (
    <Section labelledBy="metrics-title" line="end" tone="mist">
      <Headline id="metrics-title" className="text-center">
        {m.title}
      </Headline>
      <div data-line-bend="top" className="relative mt-10 rounded-panel bg-white shadow-card lg:mt-16">
        <dl data-inview="" className="grid grid-cols-2 lg:grid-cols-[1fr_1.5fr_1fr_1fr_1.05fr] [--gap:110ms]">
          {m.items.map((it, i) => (
            <div key={it.label} className="relative border-line max-lg:border-b max-lg:odd:border-e max-lg:last:col-span-2 max-lg:last:border-0 lg:border-e lg:last:border-0">
              <span aria-hidden="true" data-step="pop" style={step(i)} className="absolute -top-2 left-1/2 z-[2] -ms-2 hidden size-4 rounded-full border-[3px] border-white bg-jade shadow-[0_0_0_1px_var(--color-thread)] lg:block" />
              <div data-step="rise" style={step(i)} className="flex h-full flex-col-reverse items-center justify-end gap-3 px-2 py-8 text-center lg:py-14">
                <dt className="text-[15px] text-muted">{it.label}</dt>
                <dd className="flex items-center gap-1.5 font-display text-[clamp(1.5rem,7.4vw,2.5rem)] leading-none font-bold tracking-[-0.04em] whitespace-nowrap tabular-nums lg:text-[clamp(2rem,3.35vw,3.75rem)]">
                  {"riyal" in it && it.riyal && <Riyal className="h-[0.64em] w-auto shrink-0 text-deep" />}
                  <CountUp value={it.value} suffix={it.suffix} className="text-brand pe-[0.05em]" />
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
