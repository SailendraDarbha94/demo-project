import { steps } from "@/lib/content";
import { Container, Eyebrow, SectionTitle } from "../ui";

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="py-14 lg:py-24">
      <Container className="flex flex-col gap-7 lg:gap-14">
        <div className="flex flex-col items-center gap-2.5 text-center lg:gap-3.5">
          <Eyebrow>How it works</Eyebrow>
          <SectionTitle id="how-title">Getting started is simple</SectionTitle>
        </div>

        <ol className="grid gap-3 lg:grid-cols-3 lg:gap-6">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-[18px] border border-line bg-white p-5 lg:flex-col lg:rounded-[20px] lg:p-8"
            >
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand font-serif text-[19px] font-semibold text-white lg:size-12 lg:text-[22px]"
              >
                {index + 1}
              </span>
              <div className="flex flex-col gap-1.5 lg:gap-4">
                <h3 className="font-serif text-xl font-semibold leading-[1.12] tracking-[-0.01em] text-ink lg:text-2xl">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-[1.55] text-muted lg:text-base">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
