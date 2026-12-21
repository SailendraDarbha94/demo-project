import { gap, promise, story, whatWeDo } from "@/lib/content";
import { Container } from "../ui";

function Prose({
  id,
  title,
  paragraphs,
}: {
  id: string;
  title: string;
  paragraphs: readonly string[];
}) {
  return (
    <div className="flex flex-col gap-4 lg:gap-6">
      <h2
        id={id}
        className="font-serif text-[28px] font-semibold leading-[1.12] tracking-[-0.015em] text-ink lg:text-4xl lg:leading-[1.12]"
      >
        {title}
      </h2>
      <div className="flex flex-col gap-4 text-[15px] leading-[1.6] text-muted lg:text-[17px]">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

/** "Our Story" and "The Gap We Fill", then "What We Do" beside "Our Promise". */
export function Story() {
  return (
    <section aria-labelledby="story-title" className="py-14 lg:py-24">
      <Container className="flex flex-col gap-11 lg:gap-18">
        <div className="grid gap-11 lg:grid-cols-2 lg:gap-18">
          <Prose id="story-title" title={story.title} paragraphs={story.paragraphs} />
          <Prose id="gap-title" title={gap.title} paragraphs={gap.paragraphs} />
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:gap-6">
          <div className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-6 lg:gap-4 lg:rounded-[20px] lg:p-10">
            <h2 className="font-serif text-[22px] font-semibold leading-[1.12] tracking-[-0.01em] text-ink lg:text-[28px]">
              {whatWeDo.title}
            </h2>
            <p className="text-[15px] leading-[1.6] text-muted lg:text-[17px]">{whatWeDo.text}</p>
          </div>

          <div className="flex flex-col gap-3 rounded-[18px] bg-accent p-6 lg:gap-4 lg:rounded-[20px] lg:p-10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-ink lg:text-[13px]">
              {promise.title}
            </h2>
            <p className="font-serif text-[22px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink lg:text-[28px]">
              {promise.text}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
