import { testimonials } from "@/lib/content";
import { Container, Eyebrow, SectionTitle } from "../ui";
import { TestimonialList } from "./testimonial-list";

export function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="py-14 lg:py-24">
      <Container className="flex flex-col gap-6 lg:gap-14">
        <div className="flex flex-col items-center gap-2.5 text-center lg:gap-3.5">
          <Eyebrow>Testimonials</Eyebrow>
          <SectionTitle id="testimonials-title">What participants say</SectionTitle>
        </div>
        <TestimonialList items={testimonials} />
      </Container>
    </section>
  );
}
