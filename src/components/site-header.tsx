import Link from "next/link";
import { navLinks, site } from "@/lib/content";
import { MobileMenu } from "./mobile-menu";
import { cn, Container, EnrolButton } from "./ui";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} – home`}
      className="flex w-fit items-center gap-2.5 lg:gap-3"
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-[34px] items-center justify-center rounded-full font-serif text-[17px] font-semibold lg:size-10 lg:text-xl",
          inverted ? "bg-accent text-ink" : "bg-brand text-white",
        )}
      >
        {site.initial}
      </span>
      <span
        className={cn(
          "font-serif text-[19px] font-semibold tracking-[-0.01em] lg:text-[22px]",
          inverted ? "text-white" : "text-ink",
        )}
      >
        {site.name}
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="relative z-20">
      <Container className="flex items-center justify-between py-3.5 lg:py-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "text-[15px] font-medium transition-colors hover:text-brand",
                    i === 0 ? "text-brand" : "text-muted",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <EnrolButton size="sm" />
        </div>
        <MobileMenu />
      </Container>
    </header>
  );
}
