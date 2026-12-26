import Link from "next/link";
import clsx from "clsx";
import { Button, Knob } from "@/components/ui/Button";
import { Headline, Section, step } from "@/components/ui/primitives";
import { asset } from "@/components/ui/asset";
import { STORIES } from "@/content/pages";

type Quote = { quote: string; author: string };

/** Results for a quote come from that clinic's entry on the Success Stories page. */
const storyOf = (author: string) => STORIES.find((s) => author.startsWith(s.name.split(" ")[0]));

/** Photo cards: the quote, who said it, and that clinic's own two figures. */
export function Testimonials({ title, items, tone = "page" }: { title: string; items: ReadonlyArray<Quote>; tone?: "page" | "mist" }) {
  const one = items.length === 1;
  return (
    <Section labelledBy="testimonials-title" line={one ? "start" : 0.5} tone={tone}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Headline id="testimonials-title">{title}</Headline>
        {!one && (
          <div data-scroll-reveal="" className="max-lg:hidden">
            <Button href="/success-stories/" variant="outline">
              Success Stories
            </Button>
          </div>
        )}
      </div>
      <div data-inview="" className={clsx("mt-9 grid gap-3 lg:mt-14 [--gap:130ms]", !one && "lg:grid-cols-2 lg:gap-12")}>
        {items.map((t, i) => {
          const story = storyOf(t.author);
          return (
            <figure key={t.author} data-step="rise" style={step(i)} className={clsx("knob-host group relative isolate flex flex-col justify-between gap-10 overflow-hidden rounded-panel bg-ink p-6 text-white lg:p-11", one ? "lg:min-h-[300px]" : "lg:min-h-[500px]")}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/img/testimonial-bg.webp")} alt="" width={1300} height={558} loading="lazy" className="absolute inset-0 -z-20 size-full object-cover transition-[scale] duration-[1600ms] ease-expo group-hover:scale-105 motion-reduce:transition-none" />
              <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(155deg,rgb(41_41_41/.72),rgb(2_74_88/.92))]" />
              <div>
                <div className="flex min-h-12 items-center justify-between gap-4">
                  <figcaption className="flex items-center gap-3 font-display font-semibold text-mint">
                    <span aria-hidden="true" className="size-2 rounded-full bg-mint" />
                    {t.author}
                  </figcaption>
                  {story && (
                    <Link href="/success-stories/" aria-label={`Read the ${story.name} story`} className="shrink-0 rounded-full after:absolute after:inset-0">
                      <Knob variant="onDark" className="size-12" />
                    </Link>
                  )}
                </div>
                <blockquote className={clsx("mt-6 font-display font-medium", one ? "max-w-[34ch] text-2xl/9 lg:text-[2.25rem]/[2.9rem]" : "text-xl/8 lg:text-2xl/[2.2rem]")}>{t.quote}</blockquote>
              </div>
              {story && (
                <dl className={clsx("grid grid-cols-2 gap-x-6 border-t border-white/20 pt-6 lg:pt-8", one && "lg:max-w-[40rem]")}>
                  {story.stats.map((s) => (
                    <div key={s.label} className="flex flex-col-reverse justify-end gap-2">
                      <dt className="text-[15px]/5 text-white/80">{s.label}</dt>
                      <dd className="font-display text-[1.75rem] leading-none font-bold tracking-[-0.03em] whitespace-nowrap lg:text-[2.5rem]">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </figure>
          );
        })}
      </div>
    </Section>
  );
}
