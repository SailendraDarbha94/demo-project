import { founder, team } from "@/lib/content";
import { Container, SectionIntro } from "../ui";

/** "The Team": for now, the founder's card. */
export function Team() {
  return (
    <section aria-labelledby="team-title" className="bg-brand py-14 lg:py-24">
      <Container className="flex flex-col items-center gap-7 lg:gap-12">
        <SectionIntro id="team-title" title={team.title} lede={team.lede} inverted />

        <article className="flex w-full max-w-[960px] flex-col gap-5 rounded-[18px] bg-white/8 p-6 inset-ring inset-ring-white/12 md:flex-row md:gap-8 lg:rounded-[20px] lg:p-10">
          {/* Initials until a portrait is available. */}
          <span
            aria-hidden="true"
            className="flex size-20 shrink-0 items-center justify-center rounded-full bg-accent font-serif text-[28px] font-semibold text-ink lg:size-28 lg:text-[40px]"
          >
            {founder.initials}
          </span>

          <div className="flex min-w-0 flex-col gap-4 lg:gap-5">
            <div className="flex flex-col gap-1.5">
              <h3 className="font-serif text-2xl font-semibold leading-[1.12] tracking-[-0.01em] text-white lg:text-[30px]">
                {founder.name}
              </h3>
              <p className="text-[15px] font-medium text-accent lg:text-[17px]">{founder.role}</p>
            </div>
            <div className="flex flex-col gap-3.5 text-[15px] leading-[1.6] text-brand-soft lg:text-[17px]">
              {founder.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </article>
      </Container>
    </section>
  );
}
