import { site } from "@/lib/content";
import { ArrowRightIcon } from "./icons";
import { ButtonLink, cn, Container } from "./ui";

/** Closing band that sends people to the contact page. */
export function CallToAction({
  title,
  text,
  action,
  tone = "brand",
  flush = false,
}: {
  title: string;
  text: string;
  /** Button label. */
  action: string;
  /** "brand" is the solid teal band; "light" suits pages that end on a dark section. */
  tone?: "brand" | "light";
  /** Drop the top padding when the section above already ends with space. */
  flush?: boolean;
}) {
  const light = tone === "light";

  return (
    <section
      aria-labelledby="cta-title"
      className={cn("pb-14 lg:pb-24", !flush && "pt-14 lg:pt-24")}
    >
      <Container>
        <div
          className={cn(
            "flex flex-col gap-[18px] rounded-3xl p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:rounded-[28px] lg:px-16 lg:py-14",
            light ? "bg-brand-tint" : "bg-brand",
          )}
        >
          <div className="flex max-w-[680px] flex-col gap-2.5 lg:gap-3">
            <h2
              id="cta-title"
              className={cn(
                "font-serif text-[26px] font-semibold leading-[1.12] tracking-[-0.015em] text-balance lg:text-4xl lg:leading-[1.12]",
                light ? "text-ink" : "text-white",
              )}
            >
              {title}
            </h2>
            <p
              className={cn(
                "text-[15px] leading-normal lg:text-[17px]",
                light ? "text-muted" : "text-brand-soft",
              )}
            >
              {text}
            </p>
          </div>
          <ButtonLink
            href={site.contactHref}
            variant={light ? "primary" : "accent"}
            className="shrink-0"
          >
            {action}
            <ArrowRightIcon className="size-[18px]" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
