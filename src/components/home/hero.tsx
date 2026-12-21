import { hero, site } from "@/lib/content";
import { ArrowRightIcon, ClockIcon } from "../icons";
import { ButtonLink, Container, ImagePlaceholder } from "../ui";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-5 pb-11 lg:pt-14 lg:pb-24">
      {/* One column on phones (copy, then photo); two columns from `lg`. */}
      <Container className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_min(44%,520px)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-5 lg:gap-6">
          <h1
            id="hero-title"
            className="font-serif text-[38px] font-semibold leading-[1.08] tracking-[-0.02em] text-ink lg:text-[52px] lg:leading-[1.06] xl:text-[64px]"
          >
            {hero.title}
          </h1>
          <p className="text-lg leading-normal text-ink lg:text-[22px]">{hero.lede}</p>
          <p className="text-[15px] leading-[1.55] text-muted lg:text-lg">{hero.text}</p>
          <div className="mt-1 flex flex-col gap-3 sm:flex-row lg:mt-2 lg:gap-4">
            <ButtonLink href="/programs">
              Explore Our Programs
              <ArrowRightIcon className="size-[18px]" />
            </ButtonLink>
            <ButtonLink href={site.contactHref} variant="outline">
              Talk to Us
            </ButtonLink>
          </div>
        </div>

        <div className="relative h-[372px] lg:aspect-[520/560] lg:h-auto">
          <div
            aria-hidden="true"
            className="absolute top-[-5.4%] left-[63.5%] hidden aspect-square w-[42.3%] rounded-full bg-accent-tint lg:block"
          />
          <ImagePlaceholder
            label="Photo of a training session"
            className="absolute top-0 right-0 left-0 h-[340px] rounded-3xl lg:top-[3.6%] lg:right-[3.85%] lg:bottom-0 lg:left-[7.7%] lg:h-auto lg:rounded-[32px]"
          />

          <div className="absolute bottom-0 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-float lg:top-3/4 lg:bottom-auto lg:left-0 lg:gap-3.5 lg:rounded-[18px] lg:px-5 lg:py-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-accent-tint text-accent-ink lg:size-11">
              <ClockIcon className="size-[22px]" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-xs leading-[1.25] text-muted lg:text-[13px]">
                Session length
              </span>
              <span className="text-[15px] font-semibold leading-[1.2] text-ink lg:text-[17px]">
                {hero.sessionLength}
              </span>
            </span>
          </div>

          <div className="absolute top-[10.7%] right-[3.65%] hidden items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-float lg:flex">
            <span aria-hidden="true" className="size-2 rounded-full bg-online" />
            <span className="text-[13px] font-medium leading-[1.25] text-ink">{hero.mode}</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
