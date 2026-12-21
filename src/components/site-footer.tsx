import Link from "next/link";
import type { ReactNode } from "react";
import { programAreas, quickLinks, site } from "@/lib/content";
import { MailIcon, MapPinIcon, PhoneIcon } from "./icons";
import { Logo } from "./site-header";
import { Container } from "./ui";

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-3 flex flex-col gap-3 text-sm text-mist lg:mt-3.5 lg:gap-3.5 lg:text-[15px]">
        {children}
      </ul>
    </div>
  );
}

function ContactItem({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <span aria-hidden="true" className="mt-px shrink-0 text-accent [&>svg]:size-[18px]">
        {icon}
      </span>
      <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
    </li>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink pt-12 pb-6 lg:pt-18 lg:pb-8">
      <Container className="flex flex-col gap-8 lg:gap-12">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:flex lg:gap-14">
          <div className="col-span-2 flex flex-col gap-3.5 lg:flex-1 lg:gap-4">
            <Logo inverted />
            <p className="max-w-[340px] text-sm leading-[1.55] text-balance text-mist lg:text-[15px]">
              {site.tagline}
            </p>
          </div>

          <div className="lg:w-[210px]">
            <FooterColumn title="Program Areas">
              {programAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </FooterColumn>
          </div>

          <div className="lg:w-[150px]">
            <FooterColumn title="Quick Links">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>
          </div>

          <div className="col-span-2 lg:w-[270px]">
            <FooterColumn title="Get in Touch">
              <ContactItem icon={<MailIcon />}>
                <a
                  href={`mailto:${site.contact.emailAddress}`}
                  className="transition-colors hover:text-white"
                >
                  {site.contact.email}
                </a>
              </ContactItem>
              <ContactItem icon={<PhoneIcon />}>
                <a href={site.contact.phoneHref} className="transition-colors hover:text-white">
                  {site.contact.phone}
                </a>
              </ContactItem>
              <ContactItem icon={<MapPinIcon />}>{site.contact.locationShort}</ContactItem>
            </FooterColumn>
          </div>
        </div>

        <p className="border-t border-white/12 pt-8 text-xs text-mist lg:pt-12 lg:text-[13px]">
          © 2026 {site.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
