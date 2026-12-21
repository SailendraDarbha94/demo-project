import { cn } from "./ui";

/** Two-by-two grid of numbered points, for light or dark sections. */
export function NumberedCards({
  items,
  inverted = false,
}: {
  items: readonly { title: string; text: string }[];
  /** For sections with a dark background. */
  inverted?: boolean;
}) {
  return (
    <ol className="grid gap-3 md:grid-cols-2 lg:gap-6">
      {items.map((item, index) => (
        <li
          key={item.title}
          className={cn(
            "flex gap-4 rounded-[18px] p-5 lg:flex-col lg:rounded-[20px] lg:p-8",
            inverted ? "bg-white/8 inset-ring inset-ring-white/12" : "bg-cream",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-full font-serif text-[19px] font-semibold lg:size-12 lg:text-[22px]",
              inverted ? "bg-accent text-ink" : "bg-brand text-white",
            )}
          >
            {index + 1}
          </span>
          <div className="flex flex-col gap-1.5 lg:gap-3">
            <h3
              className={cn(
                "font-serif text-xl font-semibold leading-[1.12] tracking-[-0.01em] lg:text-2xl",
                inverted ? "text-white" : "text-ink",
              )}
            >
              {item.title}
            </h3>
            <p
              className={cn(
                "text-[15px] leading-[1.55] lg:text-base",
                inverted ? "text-brand-soft" : "text-muted",
              )}
            >
              {item.text}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
