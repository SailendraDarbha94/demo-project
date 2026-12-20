# Dr. Vijayalaxmi – Programs website

A [Next.js](https://nextjs.org) site built from the Figma mockup
"Dr. Vijayalaxmi – Programs website mockup": a home page and one page per
program, for desktop and mobile.

## Run it

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Pages

| Route              | What it is                                              |
| ------------------ | ------------------------------------------------------- |
| `/`                | Home: hero, programs, how it works, about, testimonials |
| `/programs/[slug]` | Program page: fee, outline, who it is for, FAQ          |

## Replacing the placeholder content

Everything in `[square brackets]` on the site is placeholder text from the
mockup. All of it lives in two files:

- `src/lib/programs.ts`: the programs (name, fee, dates, outline, outcomes).
  Each entry gets a card on the home page and its own page.
- `src/lib/content.ts`: everything else (hero, bio, testimonials, FAQ,
  contact details, links).

Things that still need real values:

- **Enrol link.** Every "Enrol now" button opens `site.enrolUrl` in a new tab.
  It points at the Classplus homepage as a stand-in. Replace it with her
  Classplus store link, or give a program its own `enrolUrl`.
- **Book a call / WhatsApp.** `site.bookCallHref` and `site.whatsappHref`
  scroll to the footer contact details until a booking page and number exist.
- **Photos.** The tinted blocks are `ImagePlaceholder` components
  (`src/components/ui.tsx`). Swap them for `next/image` once photos are ready.
- **Privacy policy / Terms.** Shown as plain text in the footer; no pages yet.

## Design

Colours, shadows and fonts are defined once in `src/app/globals.css`
(Tailwind CSS v4 theme). Fonts are Fraunces (headings) and Inter (body),
loaded with `next/font`. Layouts switch from the mobile to the desktop mockup
at the `lg` breakpoint (1024px).
