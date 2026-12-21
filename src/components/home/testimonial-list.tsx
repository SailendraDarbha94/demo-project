"use client";

import { useRef, useState } from "react";
import type { testimonials } from "@/lib/content";
import { QuoteIcon } from "../icons";
import { cn, toneBg } from "../ui";

/**
 * Three cards side by side from `md` up. On phones it is a swipeable row
 * showing one card at a time, with the dots from the mobile mockup.
 */
export function TestimonialList({ items }: { items: typeof testimonials }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const cardOffsets = () => {
    const list = listRef.current;
    if (!list) return [];
    const first = list.children[0] as HTMLElement | undefined;
    return Array.from(list.children, (child) =>
      first ? (child as HTMLElement).offsetLeft - first.offsetLeft : 0,
    );
  };

  const onScroll = () => {
    const list = listRef.current;
    if (!list) return;
    const offsets = cardOffsets();
    let nearest = 0;
    offsets.forEach((offset, index) => {
      if (Math.abs(offset - list.scrollLeft) < Math.abs(offsets[nearest] - list.scrollLeft)) {
        nearest = index;
      }
    });
    setActive(nearest);
  };

  const goTo = (index: number) => {
    listRef.current?.scrollTo({ left: cardOffsets()[index] ?? 0, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col gap-6">
      <ul
        ref={listRef}
        onScroll={onScroll}
        className="scrollbar-none -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:gap-6"
      >
        {items.map((item, index) => (
          <li
            key={index}
            className="flex w-full shrink-0 snap-start flex-col gap-[18px] rounded-[18px] border border-line bg-white p-6 lg:gap-5 lg:rounded-[20px] lg:p-8"
          >
            <QuoteIcon className="h-[25px] w-8 text-accent lg:h-7 lg:w-9" />
            <blockquote className="text-[15px] leading-[1.6] text-ink lg:text-base">
              {item.quote}
            </blockquote>
            <div className="mt-auto flex items-center gap-3">
              <span
                aria-hidden="true"
                className={cn("size-10 shrink-0 rounded-full lg:size-11", toneBg[item.tone])}
              />
              <p className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold leading-[1.2] text-ink lg:text-[15px]">
                  {item.name}
                </span>
                <span className="text-xs leading-[1.25] text-muted lg:text-[13px]">
                  {item.program}
                </span>
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex justify-center gap-2 md:hidden">
        {items.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show testimonial ${index + 1} of ${items.length}`}
            aria-current={index === active}
            onClick={() => goTo(index)}
            className={cn(
              "size-2 rounded-full transition-colors",
              index === active ? "bg-brand" : "bg-dot",
            )}
          />
        ))}
      </div>
    </div>
  );
}
