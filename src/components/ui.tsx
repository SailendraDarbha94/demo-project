import Link from "next/link";
import type { ReactNode } from "react";
import type { Tone } from "@/lib/content";
import { site } from "@/lib/content";
import { ExternalLinkIcon, PhotoIcon } from "./icons";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/** Centred page column: 1200px of content, 20px gutters on phones. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1280px] px-5 md:px-10", className)}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Buttons                                                                    */
/* -------------------------------------------------------------------------- */

type ButtonVariant = "primary" | "outline" | "soft" | "accent" | "outline-light";
type ButtonSize = "sm" | "md";

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold leading-[1.2] whitespace-nowrap transition-colors";

const buttonSizes: Record<ButtonSize, string> = {
  sm: "px-[18px] py-2.5 text-sm",
  md: "px-7 py-4 text-base",
};

const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  outline:
    "text-brand shadow-[inset_0_0_0_1.5px_var(--color-brand)] hover:bg-brand-tint",
  soft: "bg-brand-tint text-brand hover:bg-brand-soft",
  accent: "bg-accent text-ink hover:bg-[#f0b458]",
  "outline-light":
    "text-white shadow-[inset_0_0_0_1.5px_#fff] hover:bg-white/10 focus-visible:outline-white",
};

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Open in a new tab with a plain <a> (for links that leave the site). */
  external?: boolean;
  /** Prefetch the whole destination page, not just its shared shell. */
  prefetch?: boolean;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  external = false,
  prefetch,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const classes = cn(buttonBase, buttonSizes[size], buttonVariants[variant], className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} prefetch={prefetch} className={classes} {...rest}>
      {children}
    </Link>
  );
}

/** "Enrol now": leaves the site for Classplus, in a new tab. */
export function EnrolButton({
  href = site.enrolUrl,
  size = "md",
  className,
}: {
  href?: string;
  size?: ButtonSize;
  className?: string;
}) {
  return (
    <ButtonLink href={href} size={size} external className={className}>
      Enrol now
      <ExternalLinkIcon className={size === "sm" ? "size-3.5" : "size-4"} />
      <span className="sr-only">(opens Classplus in a new tab)</span>
    </ButtonLink>
  );
}

/* -------------------------------------------------------------------------- */
/* Text                                                                       */
/* -------------------------------------------------------------------------- */

export function Eyebrow({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <p
      className={cn(
        "text-xs font-semibold uppercase tracking-[0.08em] text-brand lg:text-[13px]",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionTitle({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <h2
      id={id}
      className={cn(
        "font-serif text-[30px] font-semibold leading-[1.12] tracking-[-0.015em] text-ink lg:text-[44px]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** Small rounded label, e.g. a program category. */
export function Tag({
  tone = "brand",
  children,
}: {
  tone?: "brand" | "accent";
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full px-3 py-1.5 text-xs font-medium leading-[1.25] lg:text-[13px]",
        tone === "brand" ? "bg-brand-tint text-brand" : "bg-accent-tint text-accent-ink",
      )}
    >
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Image placeholder                                                          */
/* -------------------------------------------------------------------------- */

export const toneBg: Record<Tone, string> = {
  brand: "bg-brand-tint",
  accent: "bg-accent-tint",
  blush: "bg-blush",
  sand: "bg-sand",
};

/**
 * Tinted block standing in for a photo, as in the mockup.
 * Swap for `next/image` once the real photos are available.
 */
export function ImagePlaceholder({
  label,
  tone = "brand",
  className,
}: {
  label: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={cn(
        "flex flex-col items-center justify-center gap-2.5 text-brand",
        toneBg[tone],
        className,
      )}
    >
      <PhotoIcon className="size-10 opacity-55" />
      <span className="px-4 text-center text-sm font-medium opacity-85">{label}</span>
    </div>
  );
}
