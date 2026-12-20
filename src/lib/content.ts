/**
 * Site-wide content.
 *
 * Text in [square brackets] is placeholder copy carried over from the Figma
 * mockup. Replace it with Dr. Vijayalaxmi's own words, numbers and contact
 * details before the site goes live.
 */

export const site = {
  name: "Dr. Vijayalaxmi",
  initial: "V",
  tagline: "Programs by Dr. Vijayalaxmi",
  description: "[One-line description of what she offers and who it is for.]",

  /**
   * Where every "Enrol now" button goes (opens in a new tab).
   * This is the Classplus homepage as a stand-in: swap it for her own
   * Classplus store link. A program can override it with its own `enrolUrl`
   * in `src/lib/programs.ts`.
   */
  enrolUrl: "https://classplusapp.com/",

  /**
   * No booking page or WhatsApp number has been provided yet, so these
   * buttons scroll to the contact details in the footer for now.
   * Example WhatsApp link: "https://wa.me/<number with country code>".
   */
  bookCallHref: "/#contact",
  whatsappHref: "/#contact",
  storyHref: "/#about",

  contact: {
    email: "[name@herdomain.com]",
    phone: "[Phone / WhatsApp]",
    location: "[City, State]",
  },
} as const;

export const navLinks = [
  { label: "Programs", href: "/#programs" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "About", href: "/#about" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
] as const;

export const hero = {
  title: "Programs that help you learn, grow and thrive",
  lede: "[One or two lines on who her programs are for and what participants gain. Replace with her own words.]",
  nextBatch: "[Date]",
  mode: "[Online & in person]",
  stats: [
    { value: "[00]+", label: "Years of experience" },
    { value: "[000]+", label: "Participants guided" },
    { value: "[0]", label: "Programs to choose from" },
  ],
} as const;

export const programsIntro = {
  title: "Find the program that fits you",
  lede: "[One line introducing the range of programs she offers.]",
} as const;

export const steps = [
  {
    title: "Choose a program",
    text: "Browse the programs and pick the one that matches your goal.",
  },
  {
    title: "Enrol online",
    text: "Sign up and pay securely. Enrolment opens on Classplus.",
  },
  {
    title: "Start learning",
    text: "[How sessions are delivered: live classes, recordings, materials, support.]",
  },
] as const;

export const about = {
  title: "Meet Dr. Vijayalaxmi",
  bio: "[Short bio: her background, qualifications and why she created these programs. Three or four lines in her own voice.]",
  credentials: [
    "[Qualification or credential]",
    "[Years of practice or teaching]",
    "[Recognition, membership or affiliation]",
  ],
} as const;

export const guide = {
  role: "[Title or qualification]",
  bio: "[Two lines on her experience relevant to this program.]",
} as const;

export type Tone = "brand" | "accent" | "blush" | "sand";

export const testimonials: {
  quote: string;
  name: string;
  program: string;
  tone: Tone;
}[] = [
  {
    quote:
      "[A participant’s words about what changed for them after the program. Two or three lines.]",
    name: "[Participant name]",
    program: "[Program attended]",
    tone: "brand",
  },
  {
    quote:
      "[A participant’s words about what changed for them after the program. Two or three lines.]",
    name: "[Participant name]",
    program: "[Program attended]",
    tone: "accent",
  },
  {
    quote:
      "[A participant’s words about what changed for them after the program. Two or three lines.]",
    name: "[Participant name]",
    program: "[Program attended]",
    tone: "blush",
  },
];

export const cta = {
  title: "Not sure which program is right for you?",
  text: "Book a free call and get guidance on where to start.",
} as const;

export const faqs = [
  {
    question: "[Frequently asked question 1]",
    answer: "[Answer to question 1.]",
  },
  {
    question: "[Frequently asked question 2]",
    answer: "[Answer to question 2.]",
  },
  {
    question: "[Frequently asked question 3]",
    answer: "[Answer to question 3.]",
  },
  {
    question: "[Frequently asked question 4]",
    answer: "[Answer to question 4.]",
  },
] as const;
