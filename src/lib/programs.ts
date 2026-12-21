/**
 * The programs, grouped by who they are for.
 *
 * Each group is one card on the Programs page. Its `id` is also what the
 * card's "Request this program" link passes to the enquiry form, so the
 * form opens with that audience already chosen.
 */

export type ProgramGroup = {
  id: string;
  audience: string;
  topics: readonly string[];
};

export const programGroups: readonly ProgramGroup[] = [
  {
    id: "class-10",
    audience: "Class 10",
    topics: [
      "Career Guidance: Future Focus",
      "Personality Development for Youth",
      "Time Management",
    ],
  },
  {
    id: "class-12",
    audience: "Class 12",
    topics: [
      "Career Guidance: Future Focus",
      "Degree vs Skill",
      "Staying Consistent When Motivation Fails",
    ],
  },
  {
    id: "puc",
    audience: "PUC",
    topics: [
      "Mind Mapping: Build a Consistent Study Schedule",
      "Mindful Youth: Building Resilience, Handling Failure and Rejection",
      "Time Management",
    ],
  },
  {
    id: "graduates",
    audience: "Degree & Graduates",
    topics: [
      "Communicate to Lead: Skills for Today's Youth",
      "Degree vs Skill",
      "Ethics and Integrity",
      "Soft Skills: Communication, Behavioural Skills and Interview Skills",
    ],
  },
  {
    id: "professionals",
    audience: "Professionals",
    topics: [
      "From Good to Great: Enhancing Efficiency at Work",
      "Ethics and Integrity",
      "Holistic Development for CSR Teams",
      "Women's Leadership Program",
      "Sales Training Program",
      "Soft Skills: Communication, Behavioural Skills and Interview Skills",
      "POSH Training: Prevention of Sexual Harassment at the Workplace",
      "Soft Skills for the Modern Workplace",
    ],
  },
  {
    id: "teachers",
    audience: "Teachers",
    topics: [
      "Emotional and Stress Management for Teachers",
      "Other topics customised for your staff on request",
    ],
  },
];

/** Choices in the enquiry form's "Audience" menu: one per group, plus a catch-all. */
export const audienceOptions: readonly { value: string; label: string }[] = [
  ...programGroups.map((group) => ({ value: group.id, label: group.audience })),
  { value: "other", label: "Other / mixed group" },
];

/** Link to the enquiry form with this group's audience already chosen. */
export function requestHref(group: ProgramGroup) {
  return `/contact?audience=${group.id}#enquiry`;
}
