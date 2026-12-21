import type { ReactNode } from "react";
import { contactPage, site } from "@/lib/content";
import { MailIcon, MapPinIcon, PhoneIcon } from "../icons";
import { IconBadge } from "../ui";

function Detail({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="flex items-center gap-3 rounded-[18px] border border-line bg-white p-4 lg:gap-4 lg:p-5">
      <IconBadge compact>{icon}</IconBadge>
      <p className="flex min-w-0 flex-col gap-1">
        <span className="text-[13px] text-muted lg:text-sm">{label}</span>
        <span className="text-sm font-semibold leading-[1.3] text-ink [overflow-wrap:anywhere] sm:text-[15px] lg:text-[17px]">
          {children}
        </span>
      </p>
    </li>
  );
}

export function ContactDetails() {
  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      <h2 className="font-serif text-[26px] font-semibold leading-[1.12] tracking-[-0.01em] text-ink lg:text-[32px]">
        {contactPage.detailsTitle}
      </h2>
      <ul className="flex flex-col gap-3">
        <Detail icon={<PhoneIcon />} label="Phone">
          <a href={site.contact.phoneHref} className="hover:text-brand">
            {site.contact.phone}
          </a>
        </Detail>
        <Detail icon={<MailIcon />} label="Email">
          <a href={`mailto:${site.contact.emailAddress}`} className="hover:text-brand">
            {site.contact.email}
          </a>
        </Detail>
        <Detail icon={<MapPinIcon />} label="Location">
          {site.contact.location}
        </Detail>
      </ul>
    </div>
  );
}
