import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** All icons inherit the current text colour. The first group was exported from the Figma mockup. */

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

/* -------------------------------------------------------------------------- */
/* Line icons for audiences, delivery facts and contact details (24px grid).  */
/* -------------------------------------------------------------------------- */

function LineIcon({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function BookIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M12 6.5c-1.6-1.300-3.800-2-6.500-2h-2v13h2c2.700 0 4.900.700 6.500 2 1.600-1.300 3.800-2 6.500-2h2v-13h-2c-2.700 0-4.900.700-6.500 2Z" />
      <path d="M12 6.500v13" />
    </LineIcon>
  );
}

export function UsersIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <circle cx="9" cy="8" r="3.250" />
      <path d="M2.750 19.500c0-3.200 2.800-5.500 6.250-5.500s6.250 2.300 6.250 5.500" />
      <path d="M15.500 5.100a3.250 3.250 0 0 1 0 5.800" />
      <path d="M17.500 14.300c2.200.700 3.750 2.600 3.750 5.200" />
    </LineIcon>
  );
}

export function MonitorIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <rect x="3" y="4.500" width="18" height="12" rx="2" />
      <path d="M8.500 20h7M12 16.500V20" />
    </LineIcon>
  );
}

export function AwardIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <circle cx="12" cy="9" r="5.250" />
      <path d="M8.600 13.400 7.500 21l4.500-2.600 4.500 2.600-1.100-7.600" />
    </LineIcon>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <circle cx="12" cy="12" r="8.500" />
      <path d="M12 7.500V12l3 2" />
    </LineIcon>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M5 4h3l1.500 4-2 1.500a12 12 0 0 0 7 7l1.500-2 4 1.500v3a1.500 1.500 0 0 1-1.600 1.500C10.500 20 4 13.500 3.500 5.600A1.500 1.500 0 0 1 5 4Z" />
    </LineIcon>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.500 7 8.500 6 8.500-6" />
    </LineIcon>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M12 21s-6.500-5.600-6.500-11a6.500 6.500 0 0 1 13 0c0 5.400-6.500 11-6.500 11Z" />
      <circle cx="12" cy="10" r="2.500" />
    </LineIcon>
  );
}
