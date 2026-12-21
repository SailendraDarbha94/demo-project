import Link from "next/link";
import { site } from "@/lib/content";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";
import { ButtonLink, cn, Container } from "./ui";

/**
 * Text lockup standing in for the logo: a monogram, the name and "Learning Lab"
 * beneath it. Replace with the real logo file once it is available.
 */
export function Logo({ inverted = false }: { inverted?: boolean }) {
  const [firstWord, ...rest] = site.name.split(" ");

  return (
    <Link
      href="/"
      aria-label={`${site.name} – home`}
      className="flex w-fit items-center gap-2.5 lg:gap-3"
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-[38px] items-center justify-center rounded-full font-serif text-[19px] font-semibold lg:size-11 lg:text-[22px]",
          inverted ? "bg-accent text-ink" : "bg-brand text-white",
        )}
      >
        {site.initial}
      </span>
      <span aria-hidden="true" className="flex flex-col gap-0.5">
        <span
          className={cn(
            "font-serif text-[21px] font-semibold leading-none tracking-[-0.01em] lg:text-2xl lg:leading-none",
            inverted ? "text-white" : "text-ink",
          )}
        >
          {firstWord}
        </span>
        <span
          className={cn(
            "text-[10px] font-semibold uppercase leading-none tracking-[0.14em] lg:text-[11px]",
            inverted ? "text-mist" : "text-brand",
          )}
        >
          {rest.join(" ")}
        </span>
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
          <NavLinks />
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href={site.contactHref} size="sm">
            Request a Program
          </ButtonLink>
        </div>
        <MobileMenu />
      </Container>
    </header>
  );
}
