# Valhall Kampcenter

A CMS-driven website with Stripe membership payments for **Valhall Kampcenter**, a non-profit Muay Thai club in Åkersberga, Sweden. The club edits all content itself in an embedded Sanity Studio.

Degree project (examensarbete) in the Frontend Developer program at Yrkeshögskolan i Borås, autumn 2026. Designed, built and deployed by **Linda Bengtsson**.

**Live site:** https://valhall-mauve.vercel.app

---

## Features

- **Single-page site built from CMS sections:** hero with the club's own footage as background video, about, trial class (Prova på), class types (Hitta ditt pass), prices, trainers, weekly schedule, FAQ and a final call to action that shows the next upcoming class.
- **Page builder:** editors add, remove and reorder sections, and can create separate pages (e.g. a privacy policy) from the same sections.
- **Weekly schedule:** recurring sessions, cancellation of a single occurrence, closed days and one-off extra sessions. Visitors can filter by class type.
- **Live content:** published changes appear on the site without a rebuild (Sanity Live Content API).
- **Studio adapted for non-technical editors:** Swedish labels, grouped sidebar, singletons that open directly, and fixed options wherever an editor could otherwise break the layout.
- **Membership and payment:** monthly or yearly subscriptions through Stripe Checkout (card, Apple Pay, Klarna). Members are saved in a private Sanity dataset, and their payment status is kept up to date by a signed Stripe webhook.
- **Accessibility:** native `<details>` accordion, `aria-pressed` filters, and reduced-motion support for the video, the cursor glow and the hover effects.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| CMS | Sanity 5 (embedded Studio, Content Lake), next-sanity 13 |
| Styling | Sass / SCSS Modules with design tokens and a fluid type scale |
| Payments | Stripe Checkout (subscription mode) and webhooks |
| Hosting | Vercel, with continuous deployment from `main` and a nightly cron job |

## Project structure

```
src/
├── app/
│   ├── (site)/                 # Public website with its own layout
│   │   ├── [slug]/             # CMS-managed pages
│   │   └── medlemskap/         # Membership flow and thank-you page
│   ├── api/
│   │   ├── stripe/webhook/     # Receives Stripe events, updates member status
│   │   └── cron/revalidate/    # Nightly revalidation (date-dependent content)
│   └── studio/[[...tool]]/     # Embedded Sanity Studio at /studio
├── _sections/                  # Page sections (Hero, ScheduleSection, PriceSection …)
├── _components/                # Reusable UI (Button, SectionHeader, RichText …)
├── sanity/
│   ├── schemaTypes/            # documents/, objects/, sections/, members/
│   ├── lib/                    # Client, live fetching, GROQ queries
│   ├── structure.ts            # Studio sidebar for the club's editors
│   └── types/                  # TypeScript types for query results
├── styles/                     # Design tokens, mixins, global styles
└── fonts/                      # Self-hosted Schibsted Grotesk
```

The code is organised in layers: **presentation** (`_sections`, `_components`), **data** (GROQ queries, `sanityFetch`, pure functions such as `buildWeek()`), **content** (`src/sanity`), and **server** (a server action that creates Stripe checkout sessions, and the route handlers under `app/api`). Secrets are only used on the server.

## Getting started

### Prerequisites

- Node.js 20 or later
- A Sanity project with two datasets: one public for website content and one private for members
- A Stripe account (sandbox is enough for development)

### Install and run

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev
```

The site runs on http://localhost:3000 and the Studio on http://localhost:3000/studio.

### Environment variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID |
| `NEXT_PUBLIC_SANITY_DATASET` | Public dataset for website content |
| `NEXT_PUBLIC_SANITY_MEMBERS_DATASET` | Private dataset for the member register |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version (optional, has a default) |
| `SANITY_WRITE_TOKEN` | Server-only token used to create members and update their status |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Signing secret for the Stripe webhook endpoint |
| `SITE_URL` | Base URL used for Stripe redirect URLs (optional, falls back to the request origin) |
| `CRON_SECRET` | Secret that Vercel Cron sends to `/api/cron/revalidate` |

### Testing the Stripe webhook locally

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Use the signing secret that the Stripe CLI prints as `STRIPE_WEBHOOK_SECRET` in `.env.local`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint |

## Deployment

The repository is connected to Vercel, which deploys on every push to `main`. All environment variables above are set in Vercel. A cron job (`vercel.json`) calls `/api/cron/revalidate` every night just after midnight Swedish time, so that "today" in the schedule and the next class in the call to action stay correct on the cached start page.

## Key decisions

The full reasoning is in the degree report. In short:

- **Sanity over Webflow and Payload:** free for the club, reviewable as code, and no server to run.
- **The price lives in one document**, referenced by both the price list and the Stripe checkout, so the amount charged is always the one shown.
- **Live Content API instead of a fully static build:** "tonight's class is cancelled" must show up immediately.
- **Payment status comes only from a signed webhook**, never from the thank-you page, which anyone can visit.
- **A token-based type scale:** nothing inside a section is larger than its section title.

## Author

Linda Bengtsson, Frontend Developer F25D, Yrkeshögskolan i Borås
