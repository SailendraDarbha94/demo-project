import { values } from "@/lib/content";
import { NumberedCards } from "../numbered-cards";
import { Container, SectionIntro } from "../ui";

/** "What We Stand For". */
export function Values() {
  return (
    <section aria-labelledby="values-title" className="bg-white py-14 lg:py-24">
      <Container className="flex flex-col gap-7 lg:gap-12">
        <SectionIntro id="values-title" title={values.title} />
        <NumberedCards items={values.items} />
      </Container>
    </section>
  );
}
