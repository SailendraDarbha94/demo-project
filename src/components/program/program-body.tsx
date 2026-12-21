import Link from "next/link";
import type { ReactNode } from "react";
import { guide, site } from "@/lib/content";
import type { Program } from "@/lib/programs";
import { ArrowRightIcon, CheckIcon, ChevronUpIcon } from "../icons";
import { ButtonLink, Container, Eyebrow } from "../ui";

function BodyHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-serif text-[26px] font-semibold leading-[1.12] tracking-[-0.01em] text-ink lg:text-[32px]">
      {children}
    </h2>
  );
}

export function ProgramBody({ program }: { program: Program }) {
  return (
    <section className="bg-white py-12 lg:py-22">
      <Container className="flex flex-col gap-11 lg:flex-row lg:items-start lg:gap-16">
        <div className="flex min-w-0 flex-1 flex-col gap-11 lg:gap-16">
          <div className="flex flex-col gap-[18px] lg:gap-6">
            <BodyHeading>What you will learn</BodyHeading>
            <ul className="grid gap-2.5 md:grid-cols-2 lg:gap-6">
              {program.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-center gap-3 rounded-[14px] bg-cream px-[18px] py-4 text-sm leading-normal text-ink lg:px-5 lg:py-[18px] lg:text-[15px]"
                >
                  <CheckIcon className="size-6 shrink-0" />
                  {outcome}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-[18px] lg:gap-6">
            <BodyHeading>Program outline</BodyHeading>
            <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
              {program.modules.map((module, index) => (
                <details key={index} open={index === 0} className="group bg-white open:bg-cream">
                  <summary className="flex items-center justify-between gap-4 px-[18px] py-4 lg:px-6 lg:py-5">
                    <span className="flex flex-col gap-1">
                      <span className="text-[11px] font-semibold uppercase leading-[1.2] tracking-[0.06em] text-brand lg:text-xs">
                        Module {index + 1}
                      </span>
                      <span className="text-base font-semibold leading-[1.2] text-ink lg:text-[17px]">
                        {module.title}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3 text-[13px] text-muted lg:gap-4 lg:text-sm">
                      {module.sessions}
                      <ChevronUpIcon className="size-5 rotate-180 text-ink transition-transform group-open:rotate-0" />
                    </span>
                  </summary>
                  <p className="px-[18px] pb-4 text-sm leading-[1.55] text-muted lg:px-6 lg:pb-5 lg:text-[15px]">
                    {module.topics}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[18px] lg:gap-6">
            <BodyHeading>Who this is for</BodyHeading>
            <ul className="flex flex-col gap-3 lg:gap-6">
              {program.audiences.map((audience) => (
                <li
                  key={audience}
                  className="flex items-center gap-3 text-[15px] leading-normal text-ink lg:gap-3.5 lg:text-[17px]"
                >
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rounded-full bg-accent lg:size-2.5"
                  />
                  {audience}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-11 lg:w-[400px] lg:shrink-0 lg:gap-6">
          <div className="flex flex-col gap-4 rounded-[20px] border border-line bg-white p-[22px] lg:gap-[18px] lg:p-6">
            <Eyebrow>Your guide</Eyebrow>
            <div className="flex items-center gap-3.5">
              <span
                role="img"
                aria-label={`Placeholder: photo of ${site.name}`}
                className="size-14 shrink-0 rounded-full bg-sand lg:size-16"
              />
              <p className="flex flex-col gap-0.5">
                <span className="font-serif text-[19px] font-semibold leading-[1.2] tracking-[-0.01em] text-ink lg:text-xl">
                  {site.name}
                </span>
                <span className="text-[13px] text-muted lg:text-sm">{guide.role}</span>
              </p>
            </div>
            <p className="text-sm leading-[1.55] text-muted lg:text-[15px]">{guide.bio}</p>
            <Link
              href={site.storyHref}
              className="flex w-fit items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark lg:text-[15px]"
            >
              Read her story
              <ArrowRightIcon className="size-[18px]" />
            </Link>
          </div>

          <div className="flex flex-col gap-3 rounded-[20px] bg-brand-tint p-[22px] lg:gap-3.5 lg:p-6">
            <h2 className="font-serif text-[22px] font-semibold leading-[1.12] tracking-[-0.01em] text-ink lg:text-2xl">
              Have a question?
            </h2>
            <p className="text-sm leading-[1.55] text-muted lg:text-[15px]">
              Message us and we will help you decide if this program is right for you.
            </p>
            {/* Full-width on phones, compact on desktop, as in the two mockups. */}
            <ButtonLink href={site.whatsappHref} className="lg:hidden">
              Message on WhatsApp
            </ButtonLink>
            <div className="hidden lg:block">
              <ButtonLink href={site.whatsappHref} size="sm">
                Message on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
