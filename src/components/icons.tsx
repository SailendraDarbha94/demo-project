import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Icons exported from the Figma mockup. They inherit the current text colour. */

export function PhotoIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <rect
        x="5"
        y="6.67"
        width="30"
        height="26.67"
        rx="5"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <circle cx="14.17" cy="15.83" r="2.5" fill="currentColor" />
      <path
        d="M6.67 28.33 15 20l6.67 6.67 5-5 6.66 6.66"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" aria-hidden="true" {...props}>
      <rect
        x="2.75"
        y="4.58"
        width="16.5"
        height="14.67"
        rx="2.75"
        stroke="currentColor"
        strokeWidth="1.56"
      />
      <path
        d="M2.75 9.17h16.5M7.33 2.75v3.67M14.67 2.75v3.67"
        stroke="currentColor"
        strokeWidth="1.56"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ExternalLinkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.08 9.92 9.92 4.08M9.92 8.75V4.08H5.25"
        stroke="currentColor"
        strokeWidth="1.28"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3.75 9h10.5M9.75 13.5 14.25 9l-4.5-4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Teal tick on a pale teal disc. */
export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="12" className="fill-brand-tint" />
      <path
        d="m7 12.5 3.2 3.2L17 9"
        className="stroke-brand"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function QuoteIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 36 28" fill="none" aria-hidden="true" {...props}>
      <path
        d="M0 28V16C0 7 5 1.5 14 0V6C10 7 8 9.5 8 13H14V28H0ZM20 28V16C20 7 25 1.5 34 0V6C30 7 28 9.5 28 13H34V28H20Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Points up; rotate 180° for the collapsed state. */
export function ChevronUpIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="m5 12.500 5-5 5 5"
        stroke="currentColor"
        strokeWidth="1.67"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M10 4.170v11.660M4.170 10h11.660"
        stroke="currentColor"
        strokeWidth="1.67"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3.330 5.830h13.340M3.330 10h13.340M3.330 14.170h13.340"
        stroke="currentColor"
        strokeWidth="1.67"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="m5 5 10 10M15 5 5 15"
        stroke="currentColor"
        strokeWidth="1.67"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
