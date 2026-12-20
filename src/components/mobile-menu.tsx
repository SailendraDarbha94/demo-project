"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { navLinks } from "@/lib/content";
import { CloseIcon, MenuIcon } from "./icons";
import { EnrolButton } from "./ui";

/** Round menu button from the mobile mockup, with a drop-down panel of the nav links. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="flex size-[42px] items-center justify-center rounded-full border border-line bg-white text-ink"
      >
        {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
      </button>

      {open && (
        <nav
          id={panelId}
          aria-label="Main"
          className="absolute inset-x-5 top-full mt-1 rounded-[18px] border border-line bg-white p-3 shadow-float md:inset-x-10"
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <EnrolButton className="mt-2 w-full" />
        </nav>
      )}
    </div>
  );
}
