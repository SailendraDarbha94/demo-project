import { cta, site } from "@/lib/content";
import { ButtonLink, Container } from "../ui";

export function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className="pb-14 lg:pb-24">
      <Container>
        <div className="flex flex-col gap-[18px] rounded-3xl bg-brand p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:rounded-[28px] lg:px-16 lg:py-14">
          <div className="flex max-w-[520px] flex-col gap-[18px] lg:gap-3">
            <h2
              id="cta-title"
              className="font-serif text-[26px] font-semibold leading-[1.12] tracking-[-0.015em] text-white lg:text-4xl lg:leading-[1.12]"
            >
              {cta.title}
            </h2>
            <p className="text-[15px] leading-normal text-brand-soft lg:text-[17px]">{cta.text}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:gap-3.5">
            <ButtonLink href={site.bookCallHref} variant="accent">
              Book a free call
            </ButtonLink>
            <ButtonLink href={site.whatsappHref} variant="outline-light">
              Message on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
