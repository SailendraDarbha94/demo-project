import Link from "next/link";
import { programHref, type Program } from "@/lib/programs";
import { ButtonLink, ImagePlaceholder, Tag } from "./ui";

export function ProgramCard({
  program,
  featured = false,
}: {
  program: Program;
  /** The first card in the mockup has a solid button; the rest use the soft one. */
  featured?: boolean;
}) {
  const href = programHref(program);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-white lg:rounded-[20px]">
      <ImagePlaceholder
        label="Program image"
        tone={program.tone}
        className="h-[170px] shrink-0 lg:h-[210px]"
      />

      <div className="flex flex-1 flex-col gap-3 p-5 lg:gap-3.5 lg:p-6">
        <div className="flex items-center justify-between gap-3">
          <Tag>{program.category}</Tag>
          <span className="text-xs font-medium text-muted lg:text-[13px]">
            {program.duration}
          </span>
        </div>

        <h3 className="font-serif text-[22px] font-semibold leading-[1.12] tracking-[-0.01em] text-ink lg:text-[26px]">
          <Link href={href} className="hover:text-brand">
            {program.name}
          </Link>
        </h3>

        <p className="text-sm leading-[1.55] text-muted lg:text-[15px]">{program.summary}</p>

        <ul className="flex flex-wrap gap-x-3.5 gap-y-1.5 text-xs text-ink lg:gap-x-4 lg:text-[13px]">
          {[program.format, `Next batch: ${program.nextBatch}`].map((item) => (
            <li key={item} className="flex items-center gap-1.5">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3 lg:pt-3.5">
          <p className="flex flex-col gap-0.5">
            <span className="text-[11px] text-muted lg:text-xs">Program fee</span>
            <span className="text-[17px] font-semibold leading-[1.2] text-ink lg:text-lg">
              {program.fee}
            </span>
          </p>
          <ButtonLink
            href={href}
            prefetch
            size="sm"
            variant={featured ? "primary" : "soft"}
            aria-label={`View program: ${program.name}`}
          >
            View program
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
