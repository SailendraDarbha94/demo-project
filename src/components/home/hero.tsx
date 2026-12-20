import { hero, site } from "@/lib/content";
import { CalendarIcon } from "../icons";
import { ButtonLink, Container, ImagePlaceholder, Tag } from "../ui";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-5 pb-11 lg:pt-14 lg:pb-24">
      {/*
        One column on phones (copy, photo, stats). From `lg` the photo moves
        to a second column that spans both rows.
      */}
      <Container className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_min(44%,520px)] lg:gap-x-16 lg:gap-y-12">
        <div className="flex flex-col gap-5 lg:gap-7 lg:self-end">
          <Tag tone="accent">{site.tagline}</Tag>
          <h1
            id="hero-title"
            className="font-serif text-[38px] font-semibold leading-[1.08] tracking-[-0.02em] text-ink lg:text-[52px] lg:leading-[1.06] xl:text-[64px]"
          >
            {hero.title}
          </h1>
          <p className="text-base leading-[1.55] text-muted lg:text-[19px]">{hero.lede}</p>
          <div className="flex flex-col gap-3 sm:flex-row lg:gap-4">
            <ButtonLink href="/#programs">Explore programs</ButtonLink>
            <ButtonLink href={site.bookCallHref} variant="outline">
              Book a free call
            </ButtonLink>
          </div>
        </div>

        <div className="relative h-[372px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:aspect-[520/560] lg:h-auto lg:self-center">
          <div
            aria-hidden="true"
            className="absolute top-[-5.4%] left-[63.5%] hidden aspect-square w-[42.3%] rounded-full bg-accent-tint lg:block"
          />
          <ImagePlaceholder
            label={`Photo of ${site.name}`}
            className="absolute top-0 right-0 left-0 h-[340px] rounded-3xl lg:top-[3.6%] lg:right-[3.85%] lg:bottom-0 lg:left-[7.7%] lg:h-auto lg:rounded-[32px]"
          />

          <div className="absolute bottom-0 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-float lg:top-3/4 lg:bottom-auto lg:left-0 lg:gap-3.5 lg:rounded-[18px] lg:px-5 lg:py-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-accent-tint text-accent-ink lg:size-11">
              <CalendarIcon className="size-[22px]" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-xs leading-[1.25] text-muted lg:text-[13px]">
                Next batch starts
              </span>
              <span className="text-[15px] font-semibold leading-[1.2] text-ink lg:text-[17px]">
                {hero.nextBatch}
              </span>
            </span>
          </div>

          <div className="absolute top-[10.7%] right-[3.65%] hidden items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-float lg:flex">
            <span aria-hidden="true" className="size-2 rounded-full bg-online" />
            <span className="text-[13px] font-medium leading-[1.25] text-ink">{hero.mode}</span>
          </div>
        </div>

        <dl className="grid grid-cols-3 gap-3 lg:flex lg:gap-12 lg:self-start">
          {hero.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-0.5 lg:gap-1">
              <dt className="text-xs leading-[1.4] text-muted lg:text-sm lg:leading-[1.2]">
                {stat.label}
              </dt>
              <dd className="font-serif text-2xl font-semibold leading-[1.12] tracking-[-0.015em] text-brand lg:text-[32px]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
