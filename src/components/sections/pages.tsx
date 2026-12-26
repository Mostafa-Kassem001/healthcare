import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Knob, TextLink } from "@/components/ui/Button";
import { Halftone, Headline, IconChip, Section, step } from "@/components/ui/primitives";
import { CellGrid } from "./product";
import { asset } from "@/components/ui/asset";
import { CONTACT } from "@/content/site";
import { ABOUT, START, articleHref, type Article, type Story } from "@/content/pages";

const LINKEDIN =
  "M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.97 1.97 0 1 0 5.3 6.94 1.97 1.97 0 0 0 5.25 3ZM20.44 13.02c0-3.22-1.72-4.72-4.01-4.72a3.46 3.46 0 0 0-3.13 1.72h-.05V8.5H10V20h3.38v-5.69c0-1.5.28-2.95 2.14-2.95 1.83 0 1.86 1.71 1.86 3.05V20h3.38l-.32-6.98Z";

/* ================================== ABOUT ================================== */

export function AboutJourney() {
  const j = ABOUT.journey;
  return (
    <Section labelledBy="journey-title" line={0.372}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,34fr)_minmax(0,66fr)] lg:gap-24">
        <div className="flex flex-col gap-10">
          <div data-scroll-reveal="" className="w-40 lg:w-56">
            <Halftone className="w-full" />
          </div>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-1">
            {j.stats.map((s) => (
              <div key={s.value} data-scroll-reveal="" className="flex flex-col-reverse gap-2">
                <dt className="max-w-[24ch] text-[15px]/6 text-muted">{s.label}</dt>
                <dd className="font-display text-[2.5rem] leading-none font-bold tracking-[-0.04em] lg:text-6xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <Headline id="journey-title">{j.title}</Headline>
          <div className="mt-8 grid gap-6 text-lg/8 text-muted">
            {j.paragraphs.map((p, i) => (
              <p key={p.slice(0, 24)} data-scroll-reveal="" className={i === 0 ? "text-ink" : undefined}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export function AboutToday() {
  const t = ABOUT.today;
  return (
    <Section labelledBy="today-title" line="end" tone="mist">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <Headline id="today-title">
            {t.title}
          </Headline>
          <p data-scroll-reveal="" className="mt-6 max-w-[40ch] text-xl/8 text-muted">
            {t.body}
          </p>
        </div>
        <ul data-inview="" className="grid content-start gap-3">
          {t.items.map((it, i) => (
            <li key={it} data-step="rise" style={step(i)} className="flex items-center gap-4 rounded-card bg-white px-5 py-4 font-display text-lg font-medium shadow-card">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-chip text-white">
                <Icon name="check" size={17} />
              </span>
              {it}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function AboutBelief() {
  const b = ABOUT.belief;
  return (
    <Section labelledBy="belief-title" line={0.655}>
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,64fr)_minmax(0,28fr)] lg:justify-between">
        <div>
          <Headline id="belief-title" size="small" strong="the trusted digital partner for ambitious clinics.">
            {b.statement}
          </Headline>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:pe-8">
            {b.steps.map((s) => (
              <li key={s.from} data-scroll-reveal="" className="border-t border-thread pt-5">
                <p className="text-[15px] text-muted">{s.from}</p>
                <p className="mt-2 font-display text-xl/7 font-semibold lg:text-2xl/8">{s.to}</p>
              </li>
            ))}
          </ol>
        </div>
        <div data-scroll-reveal="" className="relative flex justify-center">
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[78%] rounded-panel bg-tint" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(b.image.src)} alt={b.image.alt} width={b.image.w} height={b.image.h} loading="lazy" className="relative h-auto w-[190px] lg:w-[230px]" />
        </div>
      </div>
    </Section>
  );
}

export function AboutTeam() {
  const t = ABOUT.team;
  return (
    <Section labelledBy="team-title" line="start" tone="mist">
      <Headline id="team-title" strong="Executive Team">
        {t.title}
      </Headline>
      <p data-scroll-reveal="" className="mt-6 max-w-[60ch] text-lg/8 text-muted">
        {t.body}
      </p>
      <ul className="mt-8 grid gap-4 lg:mt-12 lg:grid-cols-2 lg:gap-6">
        {t.members.map((m) => (
          <li key={m.name} data-scroll-reveal="" className="rounded-panel bg-white p-6 shadow-card ring-1 ring-white lg:p-9">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(m.photo)} alt={m.name} width={88} height={88} loading="lazy" className="size-[72px] shrink-0 rounded-full object-cover lg:size-[88px]" />
              <div className="min-w-0 flex-1">
                <h3 className="text-xl">{m.name}</h3>
                <p className="mt-1 text-[15px] text-accent">{m.role}</p>
              </div>
              {(() => {
                const icon = (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d={LINKEDIN} />
                  </svg>
                );
                const cls = "grid size-11 shrink-0 place-items-center rounded-full bg-tint text-accent";
                return m.linkedin ? (
                  <a href={m.linkedin} target="_blank" rel="noopener" aria-label={`${m.name} on LinkedIn`} className={`${cls} transition-colors duration-300 hover:bg-mint hover:text-ink`}>
                    {icon}
                  </a>
                ) : (
                  <span className={cls} role="img" aria-label="LinkedIn">
                    {icon}
                  </span>
                );
              })()}
            </div>
            <p className="mt-6 text-[15px]/6 text-muted">{m.bio}</p>
          </li>
        ))}
      </ul>
      <p data-scroll-reveal="" className="mt-10 max-w-[80ch] font-display text-xl/8 font-medium lg:mt-14 lg:text-2xl/9">
        {t.closing}
      </p>
    </Section>
  );
}

export function ContactCards({ title }: { title: string }) {
  const items = [
    { icon: "phone" as const, label: CONTACT.phone.label, href: CONTACT.phone.href, ltr: true },
    { icon: "mail" as const, label: CONTACT.email.label, href: CONTACT.email.href, ltr: false },
  ];
  return (
    <Section labelledBy="talk-title" line={0.5} className="text-center">
      <div data-line-stop="">
        <Headline id="talk-title">{title}</Headline>
      </div>
      <ul className="mt-8 grid grid-cols-1 gap-3 text-start lg:mt-12 lg:grid-cols-2 lg:gap-6">
        {items.map((i) => (
          <li key={i.label} data-scroll-reveal="">
            <a href={i.href} className="knob-host group flex items-center gap-4 rounded-card bg-mist p-5 transition-[translate,box-shadow,background-color] duration-500 ease-expo hover:-translate-y-0.5 hover:bg-tint hover:shadow-float motion-reduce:transition-none lg:p-7">
              <IconChip name={i.icon} />
              <span className="min-w-0 flex-1 truncate font-display text-lg font-semibold lg:text-xl">{i.ltr ? <bdi dir="ltr">{i.label}</bdi> : i.label}</span>
              <Knob className="size-12 max-sm:hidden" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ============================== SUCCESS STORIES ============================== */

export function StoryCard({ story, first }: { story: Story; first?: boolean }) {
  const titleId = `story-${story.id}`;
  return (
    <Section labelledBy={titleId} line={0.394} tone={first ? "page" : "mist"} className="lg:!py-32">
      <article className="grid gap-10 lg:grid-cols-[minmax(0,34fr)_minmax(0,58fr)] lg:gap-24">
        <div data-scroll-reveal="" className="lg:sticky lg:top-28 lg:self-start">
          <div className="grid h-[180px] place-items-center rounded-panel bg-white shadow-card ring-1 ring-line/60 lg:h-[230px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(story.logo.src)} alt={story.logo.alt} width={story.logo.w} height={story.logo.h} loading="lazy" className="max-h-[96px] w-auto max-w-[70%] object-contain lg:max-h-[120px]" />
          </div>
          <dl className="mt-8 grid grid-cols-2 divide-x divide-line rtl:divide-x-reverse">
            {story.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-2 px-5 first:ps-1">
                <dt className="text-[15px]/6 text-muted">{s.label}</dt>
                <dd className="font-display text-[1.625rem]/8 font-bold tracking-[-0.03em] whitespace-nowrap xl:text-[2rem]/10">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="min-w-0">
          <Headline id={titleId}>{story.name}</Headline>
          {story.subtitle && <p className="mt-5 font-display text-xl/7 font-semibold lg:text-2xl/8">{story.subtitle}</p>}
          <div className="mt-7 grid gap-5 text-lg/8 text-muted">
            {story.blocks.map((b, i) => {
              switch (b.kind) {
                case "p":
                  return <p key={i}>{b.text}</p>;
                case "h3":
                  return (
                    <h3 key={i} className="mt-2 text-xl text-ink lg:text-[22px]">
                      {b.text}
                    </h3>
                  );
                case "checks":
                  return (
                    <ul key={i} className="my-2 divide-y divide-line border-y border-line">
                      {b.items.map((c) => (
                        <li key={c.title} className="flex items-start gap-4 py-5">
                          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-chip text-white">
                            <Icon name="check" size={14} />
                          </span>
                          <span>
                            <span className="block font-display text-lg/7 font-semibold text-ink">{c.title}</span>
                            {c.body && <span className="mt-1 block text-[15px]/6 text-muted">{c.body}</span>}
                          </span>
                        </li>
                      ))}
                    </ul>
                  );
                case "cta":
                  return (
                    <p key={i} className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-display font-semibold text-ink">
                      {b.text}
                      <TextLink href={b.link.href}>{b.link.label}</TextLink>
                    </p>
                  );
              }
            })}
          </div>
        </div>
      </article>
    </Section>
  );
}

/* ==================================== NEWS ==================================== */

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article data-scroll-reveal="" className="knob-host group relative grid items-center gap-6 rounded-panel lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <div className="overflow-hidden rounded-panel">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(article.image.src)}
          alt={article.image.alt}
          width={article.image.w}
          height={article.image.h}
          loading="lazy"
          className="aspect-[600/380] w-full object-cover transition-[scale] duration-[1200ms] ease-expo group-hover:scale-[1.04] motion-reduce:transition-none"
        />
      </div>
      <div className="pb-4 lg:pb-0">
        <p className="text-[15px] text-muted">
          <time dateTime={article.date}>{article.date}</time>
        </p>
        <h2 className="mt-4 text-2xl/8 lg:text-[2.25rem]/[2.75rem]">
          <Link href={articleHref(article.slug)} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </h2>
        <span className="mt-6 inline-flex items-center gap-2 font-display text-base font-semibold text-accent">
          Read More
          <span className="knob">
            <Icon name="arrow-up-right" size={18} className="rtl:-scale-x-100" />
          </span>
        </span>
      </div>
    </article>
  );
}

export function ArticleBody({ article }: { article: Article }) {
  return (
    <div className="container-page gutter py-16 lg:py-24">
      <figure data-scroll-reveal="" className="overflow-hidden rounded-panel">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(article.image.src)} alt={article.image.alt} width={article.image.w} height={article.image.h} className="aspect-[1312/620] w-full object-cover" />
      </figure>
      <div className="mx-auto mt-10 max-w-[760px] lg:mt-14">
        {article.body.map((para, i) => (
          <p key={i} data-scroll-reveal="" className="text-base/8 text-ink/85 lg:text-lg/8">
            {para.map((seg, j) =>
              typeof seg === "string" ? (
                seg
              ) : (
                <a key={j} href={seg.href} target="_blank" rel="noopener" className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent">
                  {seg.text}
                </a>
              ),
            )}
          </p>
        ))}
        <div data-scroll-reveal="" className="mt-8">
          <TextLink href="/news/">Latest News</TextLink>
        </div>
      </div>
    </div>
  );
}

/* ================================ START FOR FREE ================================ */

export function StartIncluded() {
  const s = START.included;
  return (
    <Section labelledBy="included-title" line="start">
      <Headline id="included-title" strong="Your Free Trial?">
        {s.title}
      </Headline>
      <CellGrid items={s.items.map((it) => ({ icon: it.icon, title: it.text }))} />
    </Section>
  );
}

export function StartTrial() {
  const t = START.trial;
  return (
    <Section labelledBy="trial-title" line="end" tone="mist">
      <Headline id="trial-title" strong="You Can:">
        {t.title}
      </Headline>
      <ul data-inview="" className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-4">
        {t.items.map((it, i) => (
          <li key={it.text} data-step="rise" style={step(i)} className="flex flex-col gap-8 rounded-card bg-white p-6 shadow-card ring-1 ring-white lg:p-7">
            <IconChip name={it.icon} />
            <p className="mt-auto font-display text-lg/6 font-semibold">{it.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function StartSteps() {
  const s = START.steps;
  return (
    <div>
      <Headline id="steps-title" strong="Get Started:">
        {s.title}
      </Headline>
      <ol className="mt-10 divide-y divide-line border-y border-line lg:mt-12">
        {s.items.map((it, i) => (
          <li key={it} data-scroll-reveal="" className="flex items-baseline gap-6 py-6">
            <span className="font-display text-4xl leading-none font-bold text-jade tabular-nums">{i + 1}</span>
            <span className="font-display text-xl/7 font-medium">{it}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
