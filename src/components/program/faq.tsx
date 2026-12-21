import { faqs } from "@/lib/content";
import { PlusIcon } from "../icons";
import { Container, Eyebrow, SectionTitle } from "../ui";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-12 lg:py-22">
      <Container className="flex flex-col items-center gap-6 lg:gap-12">
        <div className="flex flex-col items-center gap-2.5 text-center lg:gap-3.5">
          <Eyebrow>FAQ</Eyebrow>
          <SectionTitle id="faq-title">Questions, answered</SectionTitle>
        </div>

        <div className="flex w-full max-w-[840px] flex-col gap-2.5 lg:gap-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-[14px] border border-line bg-white">
              <summary className="flex items-center justify-between gap-3 p-[18px] text-[15px] font-medium leading-[1.45] text-ink lg:px-6 lg:py-[22px] lg:text-[17px] lg:leading-[1.25]">
                {faq.question}
                <PlusIcon className="size-5 shrink-0 text-brand transition-transform group-open:rotate-45" />
              </summary>
              <p className="px-[18px] pb-[18px] text-sm leading-[1.55] text-muted lg:px-6 lg:pb-[22px] lg:text-[15px]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
