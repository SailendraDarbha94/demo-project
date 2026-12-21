import Link from "next/link";
import { programGroups, requestHref } from "@/lib/programs";
import { ArrowRightIcon, CheckIcon } from "../icons";
import { Container } from "../ui";

/** One card per audience, listing its programs with a link to request them. */
export function ProgramGroups() {
  return (
    <section aria-labelledby="groups-title" className="py-12 lg:py-22">
      <Container>
        <h2 id="groups-title" className="sr-only">
          Programs by audience
        </h2>

        <ul className="grid gap-3 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          {programGroups.map((group) => (
            <li
              key={group.id}
              id={group.id}
              className="flex scroll-mt-6 flex-col gap-5 rounded-[18px] border border-line bg-white p-5 lg:gap-6 lg:rounded-[20px] lg:p-8"
            >
              <h3 className="border-b border-line pb-4 font-serif text-[22px] font-semibold leading-[1.12] tracking-[-0.01em] text-ink lg:pb-5 lg:text-[26px]">
                {group.audience}
              </h3>

              <ul className="flex flex-col gap-3 lg:gap-3.5">
                {group.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-3 text-[15px] leading-[1.4] text-ink lg:text-base lg:leading-[1.4]"
                  >
                    <CheckIcon className="mt-px size-5 shrink-0 lg:size-[22px]" />
                    {topic}
                  </li>
                ))}
              </ul>

              <Link
                href={requestHref(group)}
                aria-label={`Request this program: ${group.audience}`}
                className="mt-auto flex w-fit items-center gap-2 pt-1 text-[15px] font-semibold text-brand hover:text-brand-dark lg:text-base"
              >
                Request this program
                <ArrowRightIcon className="size-[18px]" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
