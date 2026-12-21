import type { ReactNode } from "react";
import { delivery } from "@/lib/content";
import { ClockIcon, MonitorIcon, UsersIcon } from "../icons";
import { Container, IconBadge, SectionIntro } from "../ui";

const icons: Record<(typeof delivery.items)[number]["icon"], ReactNode> = {
  clock: <ClockIcon />,
  monitor: <MonitorIcon />,
  users: <UsersIcon />,
};

/** "How We Deliver": duration, mode and approach. */
export function Delivery() {
  return (
    <section aria-labelledby="delivery-title" className="bg-white py-14 lg:py-24">
      <Container className="flex flex-col gap-7 lg:gap-12">
        <SectionIntro id="delivery-title" title={delivery.title} />

        <ul className="grid gap-3 md:grid-cols-3 lg:gap-6">
          {delivery.items.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-4 rounded-[18px] bg-cream p-5 md:flex-col md:text-center lg:gap-5 lg:rounded-[20px] lg:p-8"
            >
              <IconBadge tone="white">{icons[item.icon]}</IconBadge>
              <p className="flex flex-col gap-1 lg:gap-2">
                <span className="text-[13px] text-muted lg:text-sm">{item.label}</span>
                <span className="font-serif text-lg font-semibold leading-[1.2] tracking-[-0.01em] text-ink lg:text-[22px]">
                  {item.value}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
