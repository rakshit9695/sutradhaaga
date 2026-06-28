# SUTRADHAGA — website

An ultra-luxury, story-first marketplace for handwoven Banarasi silk.
*Woven from Heritage. Designed for Tomorrow.*

Built as a **concierge** experience: there is no cart or checkout. Every piece
is one of one and is acquired through a private viewing / enquiry. The design
follows the **"The Thread Remembers"** direction — alternating *Vault* (warm
near-black, gold-lit) and *Atelier* (raw-silk parchment) registers, with a
single gold thread that stitches the scroll. See `../PLAN.md` for the full
brief and the locked decisions.

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (token system in `app/globals.css` via `@theme`)
- **Framer Motion** (reveals, lightbox) + **Lenis** (smooth scroll)
- **React Three Fiber / three** (the hero's "woven silk light" shader)
- **MDX** (`@next/mdx`) for the Journal
- Local, typed content — no CMS/DB. Clean path to a CMS later.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
```

> Requires Node 18.18+ (developed on Node 24). `next/font` fetches the fonts
> at build time, so the first build needs network access.

## Project structure

```
app/
  layout.tsx            root layout: fonts, metadata, header/footer, smooth scroll
  page.tsx              home (hero, film, featured, vision, craft, invitation)
  collection/           the collection (client-filtered grid)
  piece/[slug]/         exhibit-grade product page (provenance, story, lightbox)
  craft/  house/        editorial pages
  journal/  journal/[slug]/   index + MDX article rendering
  atelier/              concierge: enquiry form (reads ?piece=slug)
  api/enquiry/route.ts  POST handler for enquiries
  icon.svg sitemap.ts robots.ts not-found.tsx
components/
  brand/   chrome/   hero/   pieces/   collection/   atelier/   thread/   ui/
lib/
  content/  pieces.ts journal.ts types.ts   site.ts utils.ts
content/journal/*.mdx  long-form articles
public/images/         curated photography (pieces / campaign / craft)
```

## Editing content

- **Pieces** — `lib/content/pieces.ts`. Each entry is a typed `Piece` (name,
  provenance, motif meaning, story, styling, images). Add images under
  `public/images/pieces/` and reference them by path. `featured: true` surfaces
  a piece on the home page.
- **Journal** — add an `.mdx` file in `content/journal/`, then register it with
  metadata in `lib/content/journal.ts` (title, excerpt, cover, date).
- **Brand details** — name, tagline, vision, and all contact info live in
  `lib/site.ts` (used by the header, footer, and atelier page).
- **Design tokens** — colours, fonts, motion, and the two registers are defined
  in `app/globals.css` under `@theme`.

## The concierge enquiry

`app/api/enquiry/route.ts` validates and currently **logs** each enquiry to the
server console. It is the single integration point — wire an email (e.g.
Resend), a CRM, or a WhatsApp Business notification there. The front end only
expects `{ ok: true }`. A honeypot field guards against basic spam.

## Deploy (Vercel)

The app lives in this `website/` subdirectory, so the Vercel project's **Root
Directory must be `website`**. Everything else (build command, output) is
auto-detected for Next.js — no `vercel.json` needed.

### Option A — CLI (manual, from this folder)

```bash
cd website
npx vercel login         # first time only
npx vercel link          # create/link the project (run from website/)
npx vercel               # preview deploy → prints a preview URL
npx vercel --prod        # production deploy
```

Because you run these from `website/`, that folder is treated as the root —
no Root Directory setting required.

### Option B — Git integration (recommended, auto-deploys)

1. vercel.com → **Add New → Project** → import `rakshit9695/sutradhaaga`.
2. Set **Root Directory = `website`** (the one critical setting).
3. Framework preset: **Next.js** (auto). Click **Deploy**.
4. Pushes to `main` ship to production; pull requests get preview URLs.

### Environment variables (optional)

None are required to deploy. See `.env.example`:
- `NEXT_PUBLIC_SITE_URL` — canonical URL for metadata/OG/sitemap.
- `RESEND_API_KEY` / `ENQUIRY_TO_EMAIL` — for when you wire the enquiry email.

Piece and journal pages are statically generated; the enquiry endpoint runs as
a serverless function (its logs appear in the Vercel dashboard).

## Accessibility & performance

- Every animation respects `prefers-reduced-motion`; the WebGL hero is skipped
  entirely in that case and is pure enhancement over a complete CSS base.
- Visible keyboard focus, a skip-to-content link, semantic landmarks, labelled
  forms, and alt text throughout.
- `next/image` optimises the detail-dense textile photography; fonts are
  self-hosted via `next/font`.
