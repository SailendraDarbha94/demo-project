import { whyAscend } from "@/lib/content";
import { NumberedCards } from "../numbered-cards";
import { Container, SectionIntro } from "../ui";

export function WhyAscend() {
  return (
    <section aria-labelledby="why-title" className="bg-brand py-14 lg:py-24">
      <Container className="flex flex-col gap-7 lg:gap-12">
        <SectionIntro id="why-title" title={whyAscend.title} lede={whyAscend.lede} inverted />
        <NumberedCards items={whyAscend.reasons} inverted />
      </Container>
    </section>
  );
}
