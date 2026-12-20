import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StickyEnrolBar } from "@/components/program/enrol-card";
import { Faq } from "@/components/program/faq";
import { ProgramBody } from "@/components/program/program-body";
import { ProgramHeader } from "@/components/program/program-header";
import { getProgram, programs } from "@/lib/programs";

/**
 * Everything on this page depends on which program the URL names, so there is
 * no shared shell worth prefetching. Let the route render per navigation
 * instead (the program cards prefetch the full page, so it still opens fast).
 */
export const instant = false;

/** One static page per program in `src/lib/programs.ts`. */
export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) return {};
  return { title: program.name, description: program.summary };
}

export default async function ProgramPage({ params }: PageProps<"/programs/[slug]">) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();

  return (
    <>
      <ProgramHeader program={program} />
      <ProgramBody program={program} />
      <Faq />
      <StickyEnrolBar program={program} />
    </>
  );
}
