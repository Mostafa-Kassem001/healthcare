import { Button } from "@/components/ui/Button";
import { DotField } from "@/components/motion/DotField";
import { Arcs, Frame, Headline } from "@/components/ui/primitives";
import { CTA_DEFAULT } from "@/content/site";

type Props = Partial<typeof CTA_DEFAULT>;

/** Closing call to action: brand gradient, 3D arcs in the corners, a living dot field. The scroll line ends here. */
export function CtaBand(props: Props) {
  const c = { ...CTA_DEFAULT, ...props };
  return (
    <section aria-labelledby="cta-title" data-line={0.5} className="relative z-[2] pt-20 lg:pt-28">
      <div data-line-stop="-16">
        <Frame className="group">
          <DotField tone="light" className="absolute inset-0 -z-10 size-full" />
          <Arcs className="absolute -start-44 -top-24 -z-10 w-[340px] rotate-[160deg] transition-[rotate] duration-[1600ms] ease-expo group-hover:rotate-[153deg] motion-reduce:transition-none lg:-start-28 lg:top-auto lg:-bottom-24 lg:w-[560px]" />
          <Arcs className="absolute -end-44 -bottom-28 -z-10 w-[360px] rotate-[10deg] transition-[rotate] duration-[1600ms] ease-expo group-hover:rotate-[16deg] motion-reduce:transition-none lg:-end-24 lg:-bottom-32 lg:w-[640px]" />
          <div className="grid min-h-[440px] place-content-center px-6 py-20 text-center lg:min-h-[560px]">
            <Headline id="cta-title" size="hero" dark>
              {c.title}
            </Headline>
            <p data-scroll-reveal="" className="mt-4 font-display text-xl font-medium lg:text-2xl">
              {c.body}
            </p>
            <div data-scroll-reveal="" className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={c.primary.href}>{c.primary.label}</Button>
              <Button href={c.secondary.href} variant="onDark">
                {c.secondary.label}
              </Button>
            </div>
          </div>
        </Frame>
      </div>
    </section>
  );
}
