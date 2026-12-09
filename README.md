# Accredian Enterprise – Partial Clone

A responsive partial clone of the Accredian Enterprise landing page built as a Full Stack Developer Intern assessment.

## Live Demo

https://accredian-enterprise-clone-six-peach.vercel.app/

## GitHub

https://github.com/akankshapatil2015/accredian-enterprise-clone

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Lucide React
- Server Actions + `useActionState` for the enquiry form
- Zod (one schema shared by client and server)

## Features

- Responsive desktop/tablet/mobile landing page
- Sticky navigation with mobile drawer
- Smooth section navigation
- Reusable UI components
- Data-driven statistics, client logos, solutions, audience cards and testimonials
- Interactive FAQ accordion
- Enquiry form with field-level validation that also works with JavaScript disabled
- Accessible: WCAG 2.2 AA (axe-core), keyboard-friendly modal menu, skip link
- SEO-friendly page metadata
- Optimized local hero images using `next/image`

## Project Structure

```text
app/
  actions/enquiry.ts      Server Action for the enquiry form
  globals.css
  layout.tsx
  page.tsx

components/
  common/                 Button, Card, FormField, Accordion…
  forms/EnquiryForm.tsx   Client form (useActionState)
  layout/                 Navbar, MobileMenu (<dialog>), Footer
  section/                Page sections

lib/
  constants.ts            Typed page content
  enquiry/schema.ts       Zod schema shared by client and server
  enquiry/store.ts        Persistence (placeholder until a database is added)
  navigation.ts
  utils.ts                cn() class-name helper

types/index.ts

public/images/
  corporate-big-hero.webp
  logo.webp
```

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Production build:

```bash
npm run build
npm start
```

## Enquiry form

The form posts to the `submitEnquiry` Server Action (`app/actions/enquiry.ts`) through React's `useActionState`.

- **One schema, two checks.** `lib/enquiry/schema.ts` is used in the browser for instant feedback and again on the server, which treats every request as untrusted.
- **Works without JavaScript.** The server returns per-field errors and the user's input, so the form re-renders correctly even when JS is disabled.
- **Accessible errors.** Invalid fields get `aria-invalid` and point at their message with `aria-describedby`; focus moves to the first invalid field and the result is announced through a live region.
- **Minimal response.** The action returns only a status, a message, field errors and the user's own values — never internal data.

Submissions are currently only acknowledged in the server log (by id and company, without personal data). Storing them in a database is the next step.

## Approach

I first identified the major content groups on the reference page and converted them into reusable sections:

1. Hero
2. Track record/statistics
3. Client partnerships
4. Accredian Edge
5. Domain expertise
6. Course segmentation
7. Target audiences
8. CAT framework / how it works
9. FAQ
10. Testimonials
11. Contact / lead capture
12. Footer

Repeated UI patterns such as cards, buttons, section headings, statistics and accordions are implemented as reusable components. Content is kept in `lib/constants.ts` so sections remain data-driven rather than duplicating markup.

## AI Usage

AI tools, including ChatGPT, were used during development for:

- Breaking the reference page into reusable components
- Planning the Next.js App Router structure
- Generating initial Tailwind/TypeScript implementation ideas
- Troubleshooting responsive layout and component behavior
- Reviewing accessibility and form-handling considerations
- Improving the README and project organization

The generated suggestions were reviewed and manually adapted. I made the final decisions around component structure, content organization, responsive breakpoints, visual hierarchy, API behavior and styling.

## What I Would Improve With More Time

- Connect enquiries to a real database/CRM
- Add email notifications and spam protection
- Add automated component/end-to-end tests
- Add analytics and conversion tracking
- Replace placeholder client wordmarks with approved brand assets
- Further tune spacing and typography against additional reference screenshots
- Add subtle production-ready animations and loading states
- Run a full Lighthouse/accessibility pass and optimize Core Web Vitals

## Deployment

The project can be deployed directly to Vercel:

```bash
npm install
npm run build
```

Then import the GitHub repository into Vercel and deploy.
