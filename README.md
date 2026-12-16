# Learnova for Enterprise

Marketing site and lead-capture flow for **Learnova**, a fictional corporate-upskilling company. It's a portfolio project: the brand, logo, copy and product mockup are original, and the clients, people and figures on the page are illustrative.

**Live site:** https://learnova-akanksha.vercel.app

## Tech stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS v4 with brand design tokens
- Server Actions + `useActionState` for the enquiry form
- Zod — one schema shared by client and server, plus validated environment variables
- Postgres on Neon with Drizzle ORM and Drizzle Kit migrations
- Resend for notification emails
- Better Auth with GitHub sign-in for the admin dashboard
- Lucide icons

## Highlights

- **Original brand.** SVG logo and favicon, indigo/amber palette defined as Tailwind theme tokens (`brand-*`, `accent-*`), and a hero "product mockup" built in HTML/CSS instead of stock imagery.
- **Enquiry form that works without JavaScript.** Validation runs in the browser for instant feedback and again in a Server Action that treats every request as untrusted; with JS disabled the server re-renders field errors and the user's input.
- **Lead pipeline.** Enquiries are stored in Postgres, the team is emailed after the response is sent, and bots are stopped by a honeypot field and per-visitor rate limiting. A failed email never loses a lead.
- **Admin dashboard.** `/admin` lists enquiries with search, status filters and pagination, lets you mark each one new, contacted or closed, and exports CSV. Sign-in is GitHub via Better Auth, limited to an email allow-list, and every page, action and export checks the session on the server.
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

db/
  schema.ts               Drizzle table definitions
  index.ts                Database client (null when not configured)
  auth-schema.ts          Better Auth tables (user, session, account, verification)
drizzle/                  Generated SQL migrations
instrumentation.ts        Validates environment variables at server start

components/
  common/                 Button, Card, Logo, FormField, Accordion…
  forms/EnquiryForm.tsx   Client form (useActionState)
  layout/                 Navbar, MobileMenu (<dialog>), Footer
  section/                Page sections, incl. HeroVisual mockup

lib/
  site.ts                 Brand name, contact details
  constants.ts            Typed page content
  env.ts                  Validated environment variables
  enquiry/schema.ts       Zod schema shared by client and server
  enquiry/store.ts        Save enquiries, rate-limit lookups
  enquiry/notify.ts       Notification email (Resend)
  enquiry/client-ip.ts    Hashed visitor IP for rate limiting
  auth.ts                 Better Auth server instance (GitHub, allow-list)
  admin/dal.ts            requireAdmin(): the single session gate
  admin/enquiries.ts      Admin queries; each one calls requireAdmin() itself
  navigation.ts · utils.ts

types/index.ts
```

## Run locally

```bash
npm install
npm run dev       # http://localhost:3000
```

No accounts are needed to run the site. Without configuration, enquiries are only logged and no email is sent.

### Connecting the database and email (optional)

1. Copy `.env.example` to `.env.local` and fill it in. Each key is explained in the file.
2. Create the table: `npm run db:migrate`
3. Restart `npm run dev`. The server logs `[env] ok { database: true, email: true }`.

To inspect stored enquiries, run `npm run db:studio`. If the configuration is incomplete (for example, a database URL without `IP_HASH_SECRET`), the server refuses to start and names the missing key.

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

What happens on submit, in order:

1. **Honeypot.** A hidden field that people never see. If it's filled in, the submission is dropped, but the bot still gets the normal success message so it learns nothing.
2. **Validation** with the shared Zod schema.
3. **Rate limit.** At most 5 enquiries per visitor per hour, counted in Postgres. Visitors are identified by an HMAC of their IP address; the IP itself is never stored.
4. **Save** to the `enquiries` table.
5. **Email** the team via Resend, using Next's `after()` so the visitor isn't kept waiting. Email content is HTML-escaped, and *Reply* goes straight to the sender. If sending fails, the enquiry is still stored and `notified_at` stays empty so it can be followed up.

## Admin dashboard

Visit `/admin`. Signing in needs the five admin keys in `.env.example` and a [GitHub OAuth app](https://github.com/settings/developers) whose callback URL is `<BETTER_AUTH_URL>/api/auth/callback/github`. Run `npm run db:migrate` to create the auth tables.

Security model:

- **Allow-list in two places.** A Better Auth database hook refuses to create an account for any email not in `ADMIN_EMAILS`. `requireAdmin()` checks the list again on every request, so removing an email revokes access even for existing sessions.
- **Data Access Layer.** Admin queries call `requireAdmin()` themselves, as the Next.js docs recommend, so a page, Server Action or Route Handler can't skip the check.
- **Never prerendered, never indexed.** Admin routes always render per request and send `noindex, nofollow`.
- **Safe CSV.** Cells that start with `=`, `+`, `-` or `@` are neutralised, so visitor-supplied text can't run as a spreadsheet formula.

## Roadmap

- [x] Store enquiries in Postgres, send email notifications, add spam protection and rate limiting
- [ ] Cloudflare Turnstile as a second layer of bot protection
- [x] Admin dashboard for enquiries, behind authentication
- [ ] Vitest + Testing Library unit tests, Playwright end-to-end tests, GitHub Actions CI
- [ ] Open Graph images, sitemap and structured data

## AI usage

AI assistants (ChatGPT, Claude Code) helped with planning, implementation ideas, accessibility review and documentation. I reviewed, tested and adapted the output, and I made the final decisions on structure, design and behaviour.
