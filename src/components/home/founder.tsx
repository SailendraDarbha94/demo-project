import { founder } from "@/lib/content";
import { ButtonLink, Container, Eyebrow, ImagePlaceholder, SectionTitle } from "../ui";

/** Introduces the founder on the home page and leads to the About page. */
export function Founder() {
  return (
    <section aria-labelledby="founder-title" className="py-14 lg:py-24">
      <Container className="flex flex-col gap-[22px] lg:flex-row lg:items-center lg:gap-18">
        <ImagePlaceholder
          label={`Portrait of ${founder.name}`}
          tone="sand"
          className="h-[340px] shrink-0 rounded-3xl lg:h-[520px] lg:w-2/5 lg:max-w-[480px] lg:rounded-[28px]"
        />

        <div className="flex min-w-0 flex-1 flex-col gap-[22px] lg:gap-7">
          <div className="flex flex-col gap-2.5 lg:gap-4">
            <Eyebrow>{founder.role}</Eyebrow>
            <SectionTitle id="founder-title">{founder.name}</SectionTitle>
          </div>

          <div className="flex flex-col gap-4 text-[15px] leading-[1.6] text-muted lg:text-[17px]">
            {founder.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ButtonLink href="/about" variant="outline" className="lg:w-fit">
            Read our story
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
