import type { Tone } from "./content";

/**
 * Program catalogue.
 *
 * Every value in [square brackets] is placeholder copy from the Figma mockup.
 * Replace the three entries below with the real programs: each one gets a
 * card on the home page and its own page at /programs/<slug>.
 */

export type Program = {
  slug: string;
  name: string;
  category: string;
  /** Colour of the image placeholder until a real image is added. */
  tone: Tone;
  summary: string;
  description: string;
  duration: string;
  format: string;
  nextBatch: string;
  language: string;
  fee: string;
  /** Optional Classplus link for this program. Falls back to `site.enrolUrl`. */
  enrolUrl?: string;
  includes: string[];
  outcomes: string[];
  modules: { title: string; sessions: string; topics: string }[];
  audiences: string[];
};

function placeholderProgram(n: number, tone: Tone): Program {
  return {
    slug: `program-${n}`,
    name: `[Program name ${n}]`,
    category: `[Category ${n}]`,
    tone,
    summary: "[Two-line summary of what this program covers and who it is for.]",
    description:
      "[Two or three lines describing the program: the problem it solves, who it is for and the result they can expect.]",
    duration: "[0 weeks]",
    format: "[Live online]",
    nextBatch: "[Date]",
    language: "[Language]",
    fee: "[₹ 0,000]",
    includes: [
      "[Number of live sessions]",
      "[Materials or recordings included]",
      "[Certificate or outcome]",
      "[Support: group, Q&A, follow-up]",
    ],
    outcomes: [1, 2, 3, 4].map(
      (i) => `[Outcome ${i}: a skill or result participants walk away with]`,
    ),
    modules: [1, 2, 3, 4].map(() => ({
      title: "[Module title]",
      sessions: "[0 sessions]",
      topics: "[Topics covered in this module.]",
    })),
    audiences: [
      "[Audience 1: who benefits most from this program]",
      "[Audience 2]",
      "[Audience 3]",
    ],
  };
}

export const programs: Program[] = [
  placeholderProgram(1, "brand"),
  placeholderProgram(2, "accent"),
  placeholderProgram(3, "blush"),
];

export const categories = Array.from(new Set(programs.map((p) => p.category)));

export function getProgram(slug: string): Program | undefined {
  return programs.find((p) => p.slug === slug);
}

export function programHref(program: Pick<Program, "slug">): string {
  return `/programs/${program.slug}`;
}
