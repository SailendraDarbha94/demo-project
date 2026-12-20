import { about, site } from "@/lib/content";
import { CheckIcon } from "../icons";
import { ButtonLink, Container, Eyebrow, ImagePlaceholder, SectionTitle } from "../ui";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white py-14 lg:py-24">
      <Container className="flex flex-col gap-[22px] lg:flex-row lg:items-center lg:gap-18">
        <ImagePlaceholder
          label={`Portrait of ${site.name}`}
          tone="sand"
          className="h-[340px] shrink-0 rounded-3xl lg:h-[520px] lg:w-2/5 lg:max-w-[480px] lg:rounded-[28px]"
        />

        <div className="flex min-w-0 flex-1 flex-col gap-[22px] lg:gap-6">
          <div className="flex flex-col gap-2.5 lg:gap-6">
            <Eyebrow>About</Eyebrow>
            <SectionTitle id="about-title">{about.title}</SectionTitle>
            <p className="text-[15px] leading-[1.55] text-muted lg:text-lg lg:leading-[1.6]">
              {about.bio}
            </p>
          </div>

          <ul className="flex flex-col gap-3 lg:gap-3.5">
            {about.credentials.map((credential) => (
              <li
                key={credential}
                className="flex items-center gap-3 text-[15px] leading-snug font-medium text-ink lg:text-base"
              >
                <CheckIcon className="size-6 shrink-0" />
                {credential}
              </li>
            ))}
          </ul>

          <ButtonLink href={site.storyHref} variant="outline" className="lg:w-fit">
            Read her story
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
