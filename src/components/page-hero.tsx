import type { ReactNode } from "react";
import { Container } from "./ui";

/** Teal band that opens the Programs, About and Contact pages. */
export function PageHero({
  title,
  lede,
  children,
}: {
  title: string;
  lede: string;
  /** Optional button under the text. */
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="bg-brand">
      <Container className="flex flex-col items-center gap-5 py-14 text-center lg:gap-6 lg:py-24">
        <h1
          id="page-title"
          className="max-w-[900px] font-serif text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-white lg:text-[56px]"
        >
          {title}
        </h1>
        <p className="max-w-[760px] text-base leading-[1.55] text-brand-soft lg:text-[19px]">
          {lede}
        </p>
        {children && <div className="mt-1 lg:mt-2">{children}</div>}
      </Container>
    </section>
  );
}
