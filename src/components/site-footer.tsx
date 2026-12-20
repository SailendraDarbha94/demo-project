import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/content";
import { programHref, programs } from "@/lib/programs";
import { Logo } from "./site-header";
import { Container } from "./ui";

const exploreLinks = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "About", href: "/#about" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "FAQ", href: `${programHref(programs[0])}#faq` },
];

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

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className="transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-ink pt-12 pb-6 lg:pt-18 lg:pb-8">
      <Container className="flex flex-col gap-8 lg:gap-12">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:flex lg:gap-16">
          <div className="col-span-2 flex flex-col gap-3.5 lg:flex-1 lg:gap-4">
            <Logo inverted />
            <p className="max-w-80 text-sm leading-[1.55] text-mist lg:text-[15px]">
              {site.description}
            </p>
          </div>

          <div className="lg:w-[200px]">
            <FooterColumn title="Programs">
              {programs.map((program) => (
                <FooterLink key={program.slug} href={programHref(program)}>
                  {program.name}
                </FooterLink>
              ))}
              <FooterLink href="/#programs">All programs</FooterLink>
            </FooterColumn>
          </div>

          <div className="lg:w-[200px]">
            <FooterColumn title="Explore">
              {exploreLinks.map((link) => (
                <FooterLink key={link.label} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </FooterColumn>
          </div>

          <div className="col-span-2 lg:w-[200px]">
            <FooterColumn title="Contact">
              <li>{site.contact.email}</li>
              <li>{site.contact.phone}</li>
              <li>{site.contact.location}</li>
            </FooterColumn>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/12 pt-8 text-xs text-mist lg:flex-row lg:items-center lg:justify-between lg:pt-12 lg:text-[13px]">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p className="hidden lg:block">Privacy policy&nbsp;&nbsp;&nbsp;·&nbsp;&nbsp;&nbsp;Terms</p>
        </div>
      </Container>
    </footer>
  );
}
