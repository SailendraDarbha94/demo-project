"use client";

import { useState } from "react";
import type { Program } from "@/lib/programs";
import { ProgramCard } from "../program-card";
import { cn } from "../ui";

const ALL = "All programs";

/** Category chips plus the grid of program cards they filter. */
export function ProgramBrowser({
  programs,
  categories,
}: {
  programs: Program[];
  categories: string[];
}) {
  const [active, setActive] = useState(ALL);
  const visible =
    active === ALL ? programs : programs.filter((program) => program.category === active);

  return (
    <>
      {/* Chips scroll sideways on phones, as in the mobile mockup. */}
      <div
        role="group"
        aria-label="Filter programs by category"
        className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0 lg:gap-2.5"
      >
        {[ALL, ...categories].map((category) => {
          const selected = category === active;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(category)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-[9px] text-[13px] font-medium leading-[1.2] transition-colors lg:px-[18px] lg:py-2.5 lg:text-sm",
                selected
                  ? "border-ink bg-ink text-white"
                  : "border-line text-muted hover:border-muted hover:text-ink",
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {visible.length > 0 ? (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visible.map((program) => (
            <li key={program.slug}>
              <ProgramCard program={program} featured={program === programs[0]} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted">No programs in this category yet.</p>
      )}
    </>
  );
}
