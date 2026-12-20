import Link from "next/link";
import { programsIntro } from "@/lib/content";
import { categories, programs } from "@/lib/programs";
import { ArrowRightIcon } from "../icons";
import { ButtonLink, Container, Eyebrow, SectionTitle } from "../ui";
import { ProgramBrowser } from "./program-browser";

export function ProgramsSection() {
  return (
    <section id="programs" aria-labelledby="programs-title" className="bg-white py-14 lg:py-24">
      <Container className="flex flex-col gap-6 lg:gap-10">
        <div className="flex items-end justify-between gap-8">
          <div className="flex max-w-[620px] flex-col gap-2.5 lg:gap-3.5">
            <Eyebrow>Programs</Eyebrow>
            <SectionTitle id="programs-title">{programsIntro.title}</SectionTitle>
            <p className="text-[15px] leading-[1.55] text-muted lg:text-lg">
              {programsIntro.lede}
            </p>
          </div>
          <Link
            href="/#programs"
            className="hidden shrink-0 items-center gap-2 text-base font-semibold text-brand hover:text-brand-dark lg:flex"
          >
            View all programs
            <ArrowRightIcon className="size-[18px]" />
          </Link>
        </div>

        <ProgramBrowser programs={programs} categories={categories} />

        <ButtonLink href="/#programs" variant="outline" className="lg:hidden">
          View all programs
        </ButtonLink>
      </Container>
    </section>
  );
}
