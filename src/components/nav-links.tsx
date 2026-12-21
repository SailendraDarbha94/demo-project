"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/content";
import { cn } from "./ui";

/** True when `href` is the page being viewed (or, for a section, one of its pages). */
export function isCurrentPage(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop navigation. The link for the current page is highlighted. */
export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-9">
      {navLinks.map((link) => {
        const current = isCurrentPage(pathname, link.href);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "text-[15px] font-medium transition-colors hover:text-brand",
                current ? "text-brand" : "text-muted",
              )}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
