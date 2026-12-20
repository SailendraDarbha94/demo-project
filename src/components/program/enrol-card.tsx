import { site } from "@/lib/content";
import type { Program } from "@/lib/programs";
import { CheckIcon } from "../icons";
import { ButtonLink, cn, EnrolButton } from "../ui";

export function EnrolCard({ program, className }: { program: Program; className?: string }) {
  return (
    <aside
      aria-label="Enrol in this program"
      className={cn(
        "flex flex-col gap-[18px] rounded-[20px] border border-line bg-white p-[22px] shadow-float lg:gap-5 lg:rounded-3xl lg:p-7",
        className,
      )}
    >
      <p className="flex flex-col gap-1 lg:gap-1.5">
        <span className="text-[13px] text-muted">Program fee</span>
        <span className="text-3xl font-semibold leading-[1.2] tracking-[-0.01em] text-brand lg:text-[34px]">
          {program.fee}
        </span>
      </p>

      <hr className="border-line" />

      <div className="flex flex-col gap-3 lg:gap-3.5">
        <h2 className="text-[15px] font-semibold text-ink">This program includes</h2>
        <ul className="flex flex-col gap-3 lg:gap-3.5">
          {program.includes.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 text-sm leading-snug text-ink lg:text-[15px]"
            >
              <CheckIcon className="size-6 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <EnrolButton href={program.enrolUrl} />
      <ButtonLink href={site.bookCallHref} variant="outline">
        Ask a question
      </ButtonLink>
      <p className="text-center text-xs leading-normal text-muted lg:text-[13px]">
        Enrolment and payment open on Classplus.
      </p>
    </aside>
  );
}

/** Phone-only bar that stays at the bottom of the screen while the program page scrolls. */
export function StickyEnrolBar({ program }: { program: Program }) {
  return (
    <div className="sticky bottom-0 z-10 flex items-center justify-between border-t border-line bg-white px-5 py-3 shadow-bar lg:hidden">
      <p className="flex flex-col gap-0.5">
        <span className="text-[11px] text-muted">Program fee</span>
        <span className="text-lg font-semibold leading-[1.2] text-ink">{program.fee}</span>
      </p>
      <EnrolButton href={program.enrolUrl} size="sm" />
    </div>
  );
}
