import Link from "next/link";
import type { Program } from "@/lib/programs";
import { Container, ImagePlaceholder, Tag } from "../ui";
import { EnrolCard } from "./enrol-card";

export function ProgramHeader({ program }: { program: Program }) {
  const facts = [
    { label: "Duration", value: program.duration },
    { label: "Format", value: program.format },
    { label: "Next batch", value: program.nextBatch },
    { label: "Language", value: program.language },
  ];

  return (
    <section aria-labelledby="program-title" className="pt-3 pb-10 lg:pt-8 lg:pb-22">
      <Container className="flex flex-col gap-5 lg:gap-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-[13px] text-muted lg:gap-2 lg:text-sm">
            <li>
              <Link href="/#programs" className="hover:text-brand">
                Programs
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-ink">
              {program.name}
            </li>
          </ol>
        </nav>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-16">
          <div className="flex min-w-0 flex-1 flex-col gap-5 lg:gap-6">
            <Tag tone="accent">{program.category}</Tag>
            <h1
              id="program-title"
              className="font-serif text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink lg:text-[56px]"
            >
              {program.name}
            </h1>
            <p className="text-base leading-[1.55] text-muted lg:text-[19px]">
              {program.description}
            </p>

            {/* The mockup shows the cover before the key facts on phones, after them on desktop. */}
            <dl className="order-2 grid grid-cols-2 gap-2.5 lg:order-1 lg:grid-cols-4 lg:gap-4">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 rounded-[14px] border border-line bg-white px-4 py-3.5 lg:px-[18px] lg:py-4"
                >
                  <dt className="text-xs text-muted">{fact.label}</dt>
                  <dd className="text-[15px] font-semibold leading-[1.2] text-ink lg:text-base">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ImagePlaceholder
              label="Program cover image or intro video"
              tone={program.tone}
              className="order-1 h-[210px] rounded-[20px] lg:order-2 lg:h-[380px] lg:rounded-3xl"
            />
          </div>

          <EnrolCard program={program} className="lg:w-[400px] lg:shrink-0" />
        </div>
      </Container>
    </section>
  );
}
