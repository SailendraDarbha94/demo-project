import type { ReactNode } from "react";
import { audiences, type AudienceIcon } from "@/lib/content";
import { ArrowRightIcon, AwardIcon, BookIcon, MonitorIcon, UsersIcon } from "../icons";
import { ButtonLink, Container, IconBadge, SectionIntro } from "../ui";

const icons: Record<AudienceIcon, ReactNode> = {
  book: <BookIcon />,
  users: <UsersIcon />,
  monitor: <MonitorIcon />,
  award: <AwardIcon />,
};

/** "Who We Work With": the four audiences, with a link to the full program list. */
export function Audiences() {
  return (
    <section aria-labelledby="audiences-title" className="bg-white py-14 lg:py-24">
      <Container className="flex flex-col gap-7 lg:gap-12">
        <SectionIntro id="audiences-title" title={audiences.title} lede={audiences.lede} />

        <ul className="grid gap-3 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4">
          {audiences.groups.map((group) => (
            <li
              key={group.title}
              className="flex flex-col gap-4 rounded-[18px] bg-cream p-5 lg:gap-5 lg:rounded-[20px] lg:p-7"
            >
              <IconBadge tone="white">{icons[group.icon]}</IconBadge>
              <div className="flex flex-col gap-2 lg:gap-2.5">
                <h3 className="font-serif text-xl font-semibold leading-[1.12] tracking-[-0.01em] text-ink lg:text-2xl">
                  {group.title}
                </h3>
                <p className="text-[15px] leading-[1.55] text-muted">{group.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex justify-center">
          <ButtonLink href="/programs" className="w-full sm:w-auto">
            See All Programs
            <ArrowRightIcon className="size-[18px]" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
