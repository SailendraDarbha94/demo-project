import Link from "next/link";
import type { ReactNode } from "react";
import { PhotoIcon } from "./icons";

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
  accent: "bg-accent text-ink hover:bg-[#f0b458] focus-visible:outline-white",
  "outline-light":
    "text-white shadow-[inset_0_0_0_1.5px_#fff] hover:bg-white/10 focus-visible:outline-white",
};

/** Class names for a pill button, for use on a real <button>. */
export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(buttonBase, buttonSizes[size], buttonVariants[variant], className);
}

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  "aria-label"?: string;
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link href={href} className={buttonClasses({ variant, size, className })} {...rest}>
      {children}
    </Link>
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
  inverted = false,
  className,
  children,
}: {
  id?: string;
  /** White text, for sections with a dark background. */
  inverted?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <h2
      id={id}
      className={cn(
        "font-serif text-[30px] font-semibold leading-[1.12] tracking-[-0.015em] lg:text-[44px]",
        inverted ? "text-white" : "text-ink",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** Centred heading for a section, with an optional line of text under it. */
export function SectionIntro({
  id,
  title,
  lede,
  inverted = false,
}: {
  id: string;
  title: string;
  lede?: string;
  inverted?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-2.5 text-center lg:gap-3.5">
      <SectionTitle id={id} inverted={inverted}>
        {title}
      </SectionTitle>
      {lede && (
        <p
          className={cn(
            "max-w-[720px] text-[15px] leading-[1.55] lg:text-lg",
            inverted ? "text-brand-soft" : "text-muted",
          )}
        >
          {lede}
        </p>
      )}
    </div>
  );
}

/** Rounded square holding a line icon. */
export function IconBadge({
  tone = "tint",
  compact = false,
  children,
}: {
  /** "white" for badges that sit on a cream card. */
  tone?: "tint" | "white";
  /** Slightly smaller on phones, where the text beside it needs the room. */
  compact?: boolean;
  children: ReactNode;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-2xl text-brand [&>svg]:size-6",
        tone === "white" ? "bg-white" : "bg-brand-tint",
        compact ? "size-10 lg:size-12" : "size-12",
      )}
    >
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Image placeholder                                                          */
/* -------------------------------------------------------------------------- */

type Tone = "brand" | "sand";

const toneBg: Record<Tone, string> = {
  brand: "bg-brand-tint",
  sand: "bg-sand",
};

/**
 * Tinted block standing in for a photo.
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
