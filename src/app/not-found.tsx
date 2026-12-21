import { ButtonLink, Container, Eyebrow, SectionTitle } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-20 lg:py-32">
      <Container className="flex flex-col items-center gap-5 text-center">
        <Eyebrow>Page not found</Eyebrow>
        <SectionTitle>We could not find that page</SectionTitle>
        <p className="max-w-md text-base leading-[1.55] text-muted">
          The link may be old, or the program may have moved.
        </p>
        <ButtonLink href="/#programs">Explore programs</ButtonLink>
      </Container>
    </section>
  );
}
