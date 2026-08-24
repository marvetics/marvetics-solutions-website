# Marvetics Solutions — Website

Production-grade Next.js 16 (App Router) build of the Marvetics Solutions
site: dark, futuristic design system; animated hero with a mouse-reactive
canvas grid/particle visual; full Services, Academy, About, Portfolio,
Blog, Contact and Consultation pages; validated forms; SEO metadata,
sitemap and robots.txt.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

Both commands build cleanly with zero TypeScript and zero ESLint errors
as of this delivery.

## What's fully built (Phases 1–4, 6, 7, 8, 10, 11 of the brief)

- Design system: dark futuristic palette (`#050505` / `#0A0A0A`, coral-red
  `#FF5A3C` accent), Space Grotesk + Inter (self-hosted via `@fontsource`
  so builds never depend on reaching Google Fonts), full type scale.
- Global navigation (floating, glass-blur on scroll) + animated fullscreen
  mobile menu + footer.
- Homepage: cinematic hero (canvas-based digital grid + particles, mouse-
  reactive, scroll scale/fade, respects `prefers-reduced-motion`), intro
  statement, services grid, 6-stage growth process timeline, animated
  stat counters, portfolio teaser, academy teaser, final CTA.
- `/services` overview + dynamic `/services/[slug]` detail pages for all
  six categories.
- `/academy` — online program, all three offline programs (with the
  7-month program correctly flagged as flagship/"Start Your Course
  Business"), tools, methodology, audience segments, why-Marvetics.
- `/about` — founder section for Sahil Kumar Chaudhary.
- `/portfolio` and `/blog` — real structure, case studies and posts
  clearly marked "publishing soon" rather than inventing client names,
  results, or numbers (per the brief's content rule).
- `/contact` and `/consultation` — react-hook-form + zod validated forms
  posting to `/api/contact` and `/api/consultation`.
- `/thank-you`, `/privacy-policy`, `/terms`, custom 404.
- `sitemap.ts`, `robots.ts`, Organization JSON-LD, per-page metadata,
  Open Graph/Twitter cards.

## What's intentionally stubbed (needs your credentials, not code)

The API routes at `app/api/contact/route.ts` and
`app/api/consultation/route.ts` validate submissions and return a lead ID
today. Each has `TODO` comments marking exactly where to add, once you
have the relevant accounts:

- **Supabase**: create the tables from Section 25 of the brief
  (`leads`, `consultations`, `academy_enquiries`, etc.), then insert
  from these routes using `SUPABASE_SERVICE_ROLE_KEY` as a **server-only**
  env var (`.env.local`, never committed, never sent to the client).
- **Transactional email** (confirmation to visitor + notification to
  Marvetics) — any provider (Resend, Postmark, SendGrid).
- **WhatsApp Business API** notification.
- **GA4 / GTM / Meta Pixel** — add the standard snippets in
  `app/layout.tsx` once you have the IDs, then fire conversion events
  in the two form components on successful submit.

Not built in this pass, each a substantial follow-on effort in its own
right: `/admin` dashboard (Section 26), dynamic blog posts and CMS
wiring (Section 27), Supabase Auth, calendar integration for
`/consultation`. The routing, tables, and page shells are already in
place to slot these in without restructuring.

## Logo

No logo file was provided in this session — the nav currently renders
"MARVETICS" as text. Drop the real logo into `public/` and swap it into
`components/nav.tsx` and `components/footer.tsx` (plus generate a
favicon) when you have the asset.
"# marvetics-solutions-website" 
