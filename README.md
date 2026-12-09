# Learnova for Enterprise

Marketing site and lead-capture flow for **Learnova**, a fictional corporate-upskilling company. It's a portfolio project: the brand, logo, copy and product mockup are original, and the clients, people and figures on the page are illustrative.

## Tech stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS v4 with brand design tokens
- Server Actions + `useActionState` for the enquiry form
- Zod — one schema shared by client and server
- Lucide icons

## Highlights

- **Original brand.** SVG logo and favicon, indigo/amber palette defined as Tailwind theme tokens (`brand-*`, `accent-*`), and a hero "product mockup" built in HTML/CSS instead of stock imagery.
- **Enquiry form that works without JavaScript.** Validation runs in the browser for instant feedback and again in a Server Action that treats every request as untrusted; with JS disabled the server re-renders field errors and the user's input.
- **Accessible.** WCAG 2.2 AA with 0 axe-core violations at desktop and mobile widths; a native `<dialog>` mobile menu (focus containment, Escape, focus return, scroll lock); a WAI-ARIA accordion; a skip link; and `prefers-reduced-motion` support.
- **Data-driven content.** All copy lives in typed objects in `lib/constants.ts`, and brand details in `lib/site.ts`.
- **Mostly static.** Only the navigation, accordion and form ship JavaScript to the browser; everything else is a Server Component.

## Project structure

```text
app/
  actions/enquiry.ts      Server Action for the enquiry form
  icon.svg                Favicon (Learnova mark)
  globals.css             Tailwind setup and brand tokens
  layout.tsx · page.tsx

components/
  common/                 Button, Card, Logo, FormField, Accordion…
  forms/EnquiryForm.tsx   Client form (useActionState)
  layout/                 Navbar, MobileMenu (<dialog>), Footer
  section/                Page sections, incl. HeroVisual mockup

lib/
  site.ts                 Brand name, contact details
  constants.ts            Typed page content
  enquiry/schema.ts       Zod schema shared by client and server
  enquiry/store.ts        Persistence (placeholder until a database is added)
  navigation.ts · utils.ts

types/index.ts
```

## Run locally

```bash
npm install
npm run dev       # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Enquiry form

The form posts to the `submitEnquiry` Server Action (`app/actions/enquiry.ts`) through React's `useActionState`.

- **One schema, two checks.** `lib/enquiry/schema.ts` gives instant feedback in the browser and is enforced again on the server.
- **Accessible errors.** Invalid fields get `aria-invalid` and point at their message with `aria-describedby`; focus moves to the first invalid field and the result is announced through a live region.
- **Minimal response.** The action returns only a status, a message, field errors and the user's own values.

Submissions are currently acknowledged in the server log only, by id and company and without personal data. Storing them in a database comes next.

## Roadmap

- [ ] Store enquiries in Postgres, send email notifications, add spam protection and rate limiting
- [ ] Admin dashboard for enquiries, behind authentication
- [ ] Vitest + Testing Library unit tests, Playwright end-to-end tests, GitHub Actions CI
- [ ] Open Graph images, sitemap and structured data

## AI usage

AI assistants (ChatGPT, Claude Code) helped with planning, implementation ideas, accessibility review and documentation. I reviewed, tested and adapted the output, and I made the final decisions on structure, design and behaviour.
