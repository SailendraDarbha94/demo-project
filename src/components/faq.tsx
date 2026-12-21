import { faqs } from "@/lib/content";
import { PlusIcon } from "./icons";
import { Container, SectionIntro } from "./ui";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white py-14 lg:py-24">
      <Container className="flex flex-col items-center gap-7 lg:gap-12">
        <SectionIntro id="faq-title" title={faqs.title} />

        <div className="flex w-full max-w-[840px] flex-col gap-2.5 lg:gap-3">
          {faqs.items.map((faq) => (
            <details key={faq.question} className="group rounded-[14px] bg-cream">
              <summary className="flex items-center justify-between gap-3 rounded-[14px] p-[18px] text-[15px] font-semibold leading-[1.45] text-ink lg:px-6 lg:py-[22px] lg:text-[17px] lg:leading-[1.25]">
                {faq.question}
                <PlusIcon className="size-5 shrink-0 text-brand transition-transform group-open:rotate-45" />
              </summary>
              <p className="px-[18px] pb-[18px] text-sm leading-[1.55] text-muted lg:px-6 lg:pb-[22px] lg:text-base">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
