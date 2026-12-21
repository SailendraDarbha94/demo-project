# Ascend Learning Lab – website

A [Next.js](https://nextjs.org) site for Ascend Learning Lab: soft skills,
study habits and career readiness programs for school students, graduates,
teachers and working professionals.

## Run it

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Pages

| Route       | What it is                                                              |
| ----------- | ----------------------------------------------------------------------- |
| `/`         | Home: hero, who we work with, the founder, closing call to action       |
| `/programs` | Programs by audience, how we deliver, why Ascend Learning Lab           |
| `/about`    | Our story, the gap we fill, what we stand for, the team                 |
| `/contact`  | Contact details, the enquiry form, frequently asked questions           |

## Editing the content

The copy comes from the client's content document and lives in two files, so
wording changes never need a component edit:

- `src/lib/programs.ts`: the program groups (Class 10, Class 12, PUC, Degree &
  Graduates, Professionals, Teachers) and their topics.
- `src/lib/content.ts`: everything else (hero, audiences, founder bio, about
  page, FAQ, contact details, footer).

The founder's name is set once, as `founder.name` in `content.ts`.

## How the enquiry form works

There is no server behind the form yet. "Send Enquiry" opens the visitor's own
email app with the enquiry written out and addressed to
`site.contact.emailAddress`. To collect enquiries directly, replace
`handleSubmit` in `src/components/contact/enquiry-form.tsx` with a call to a
form or email service.

A "Request this program" link on the Programs page opens the form with that
audience already selected (`/contact?audience=class-10#enquiry`).

## Still needed

- **Logo.** The header and footer use a text lockup (`Logo` in
  `src/components/site-header.tsx`) and `src/app/icon.svg` is a plain "A".
- **Photos.** The hero and the founder section on the home page show
  `ImagePlaceholder` blocks (`src/components/ui.tsx`). Swap them for
  `next/image` once photos are ready.
- **Social links.** No profile URLs yet, so the footer has no social icons.
- **Newsletter sign-up.** Left out until there is a mailing-list service.
- **Privacy Policy / Terms of Use.** No text yet, so there are no pages or links.

## Design

Colours, shadows and fonts are defined once in `src/app/globals.css`
(Tailwind CSS v4 theme). Fonts are Fraunces (headings) and Inter (body),
loaded with `next/font`. Layouts switch from the mobile to the desktop
arrangement at the `lg` breakpoint (1024px).
