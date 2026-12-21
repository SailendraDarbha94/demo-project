/**
 * Site-wide content for Ascend Learning Lab.
 *
 * The copy comes from the client's content document ("ASCEND WEB CONTENT").
 * Every page reads its text from this file and from `programs.ts`, so wording
 * changes belong here rather than in the components.
 */

export const site = {
  name: "Ascend Learning Lab",
  initial: "A",
  tagline:
    "Practical training that helps people move from where they are to where they want to be.",
  description:
    "Soft skills, study habits and career readiness for school students, graduates, teachers and working professionals.",

  /** Where "Request a Program", "Talk to Us" and "Get in Touch" lead. */
  contactHref: "/contact",

  contact: {
    phone: "9880188943",
    phoneHref: "tel:+919880188943",
    email: "Vijaya.pradeep2007@gmail.com",
    /** Enquiries from the contact form are addressed here. */
    emailAddress: "vijaya.pradeep2007@gmail.com",
    location: "India — online and offline sessions available",
    locationShort: "India — online & offline",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * The founder's name is written once here. The content document spells it
 * two ways ("Dr. Vijayalakshmi R." in the page drafts, "Dr. Vijaya Lakshmi
 * Rangabhatla" in the typed bio); the site uses the typed version throughout.
 */
export const founder = {
  name: "Dr. Vijaya Lakshmi Rangabhatla",
  initials: "VL",
  role: "Founder and Lead Trainer",
  bio: [
    "Dr. Vijaya Lakshmi is a Ph.D. in Management with 18+ years of leadership in learning and development, spanning education, EdTech, corporate and the development sector. From PES University to ISDC Global, she has built training functions and delivery ecosystems, including scaling programs across 150+ partner institutions and leading trainer teams across South India.",
    "She was part of the founding team for Gyananidhi, a skill development NGO and trust, and understands both strategy and ground realities. A certified OD and change professional who speaks eight languages, she founded Ascend Learning Lab to help students, graduates, teachers and professionals build the skills that careers and lives demand.",
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Home                                                                       */
/* -------------------------------------------------------------------------- */

export const hero = {
  title: "Programs That Build People",
  lede: site.description,
  text: "Ascend Learning Lab designs and delivers practical training that helps people move from where they are to where they want to be.",
  /** Short labels on the two cards floating over the hero photo. */
  sessionLength: "2 hours to half-day",
  mode: "Online and offline",
} as const;

export type AudienceIcon = "book" | "users" | "monitor" | "award";

export const audiences = {
  title: "Who We Work With",
  lede: "Programs designed for every stage — from school to the workplace.",
  groups: [
    {
      icon: "book",
      title: "School Students",
      text: "Class 10, 12 & PUC — career guidance, personality development, time management and resilience.",
    },
    {
      icon: "users",
      title: "Graduates",
      text: "Degree holders and fresh graduates — soft skills, communication, ethics and interview readiness.",
    },
    {
      icon: "monitor",
      title: "Professionals",
      text: "Working professionals — efficiency, leadership, sales training and holistic development.",
    },
    {
      icon: "award",
      title: "Teachers",
      text: "Educators — emotional and stress management, and customised staff development programs.",
    },
  ],
} as const satisfies {
  title: string;
  lede: string;
  groups: readonly { icon: AudienceIcon; title: string; text: string }[];
};

/* -------------------------------------------------------------------------- */
/* Programs                                                                   */
/* -------------------------------------------------------------------------- */

export const programsPage = {
  title: "Programs That Build People",
  lede: site.description,
} as const;

export const delivery = {
  title: "How We Deliver",
  items: [
    { icon: "clock", label: "Duration", value: "2-hour sessions to half-day programs" },
    { icon: "monitor", label: "Mode", value: "Online and offline" },
    { icon: "users", label: "Approach", value: "Customised to your group" },
  ],
} as const;

export const whyAscend = {
  title: "Why Ascend Learning Lab",
  lede: "Every program is built around practice, not just talk.",
  reasons: [
    {
      title: "Practice Over Talk",
      text: "Every session is built around doing, not just listening. Participants leave with tools they can use the next day.",
    },
    {
      title: "Customised to Your Group",
      text: "No two groups are the same. Every program is tailored to the audience, context and outcomes you need.",
    },
    {
      title: "Online and Offline",
      text: "Flexible delivery — 2-hour sessions to half-day programs, conducted wherever your group is.",
    },
    {
      title: "Honest Guidance",
      text: "Practical sessions and honest feedback from a trainer who has been in the corporate world, academics and edtech.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* About                                                                      */
/* -------------------------------------------------------------------------- */

export const aboutPage = {
  title: "Skills Can Be Built",
  lede: "Ascend Learning Lab was founded on one belief: anyone willing to practise can grow. We exist to close the gap between what people learn and what life and work actually ask of them.",
} as const;

export const story = {
  title: "Our Story",
  paragraphs: [
    "Ascend Learning Lab began with one belief: skills can be built, and anyone willing to practise can grow.",
    `I am ${founder.name}. I started out as a beginner in the corporate world, learning on the job what no textbook had taught me. From there I moved into academics, and then into edtech, working with students, institutions and organisations. Along the way I took on training consultancies for schools, colleges and companies.`,
    "Each step showed me the same thing from a different side: talent is rarely the problem. Direction, habits and confidence are.",
  ],
} as const;

export const gap = {
  title: "The Gap We Fill",
  paragraphs: [
    "Too many young people finish school and college with marks and degrees but without clear career direction, the habit of staying consistent when motivation fades, or the confidence to communicate and face an interview.",
    "Too many professionals and teachers are expected to perform, lead and cope without anyone teaching them how. Ascend Learning Lab exists to close that gap.",
  ],
} as const;

export const whatWeDo = {
  title: "What We Do",
  text: "We run focused programs on soft skills, study habits, resilience, ethics and career readiness for school students, graduates, teachers and working professionals. Every program is customised to your group, delivered online or offline, and built around practice, not just talk.",
} as const;

export const promise = {
  title: "Our Promise",
  text: "Practical sessions, honest guidance and the belief that every learner can ascend — one step at a time.",
} as const;

export const values = {
  title: "What We Stand For",
  items: [
    {
      title: "Practice Over Theory",
      text: "We build sessions around doing. Participants leave with tools they can use the next day, not just notes from a lecture.",
    },
    {
      title: "Customised Always",
      text: "Every program is tailored to the group, the context and the outcomes that matter to you.",
    },
    {
      title: "Honest and Direct",
      text: "We say what needs to be said. No jargon, no filler — just clear, practical guidance.",
    },
    {
      title: "Every Learner Can Ascend",
      text: "We believe growth is available to anyone willing to show up and practise. That belief shapes everything we do.",
    },
  ],
} as const;

export const team = {
  title: "The Team",
  lede: `Ascend Learning Lab is led by ${founder.name}. As the team grows, each new member brings their own expertise to the programs we deliver.`,
} as const;

/* -------------------------------------------------------------------------- */
/* Contact                                                                    */
/* -------------------------------------------------------------------------- */

export const contactPage = {
  title: "Let's Build Something Together",
  lede: "Tell us about your group and what you want them to gain. We will customise a program to fit.",
  detailsTitle: "Contact Details",
  formTitle: "Send an Enquiry",
} as const;

/**
 * Choices in the enquiry form's "Preferred Format" menu. The content document
 * shows the menu closed, so these follow the "Online and offline" delivery mode.
 */
export const formatOptions = ["Online", "Offline (in person)", "Not sure yet"] as const;

export const faqs = {
  title: "Frequently Asked Questions",
  items: [
    {
      question: "What types of groups do you work with?",
      answer:
        "We work with school students (Class 10, 12, PUC), degree students and graduates, working professionals, and teachers. Every program is customised to the group.",
    },
    {
      question: "How long are the sessions?",
      answer:
        "Programs range from 2-hour sessions to half-day workshops, depending on the topic and your group's needs.",
    },
    {
      question: "Do you conduct sessions online and offline?",
      answer:
        "Yes — we deliver both online and offline. We will work with whatever format suits your institution or organisation.",
    },
    {
      question: "Can you customise a program for our specific needs?",
      answer:
        "Absolutely. Customisation is at the heart of what we do. Share your group's context and goals and we will design a program around them.",
    },
    {
      question: "How do I get a quote?",
      answer:
        "Fill in the enquiry form with your group details and preferred format. We will get back to you within 24 hours with a proposal.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Closing calls to action                                                    */
/* -------------------------------------------------------------------------- */

export const callsToAction = {
  home: {
    title: contactPage.title,
    text: contactPage.lede,
    action: "Request a Program",
  },
  programs: {
    title: "Not sure which program fits your group?",
    text: "Tell us about your audience and goals. We will design something that works.",
    action: "Request a Program",
  },
  about: {
    title: "Want to work with us?",
    text: "Tell us about your group and what you want them to gain.",
    action: "Get in Touch",
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Footer                                                                     */
/* -------------------------------------------------------------------------- */

export const programAreas = [
  "Soft Skills",
  "Study Habits",
  "Career Readiness",
  "Personality Development",
  "Resilience & Mindfulness",
  "Leadership & Ethics",
] as const;

export const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
