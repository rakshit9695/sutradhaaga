# SUTRADHAGA — Website Plan
### *Woven from Heritage. Designed for Tomorrow.*

A build plan for an ultra-luxury, story-first marketplace for handwoven traditional apparel (Banarasi sarees, suits, drapes). This document is the review gate — **nothing is built until it is approved.** It is decisive where it can be and flags the few choices that are genuinely yours at the end.

---

## 1. Brand Review — what the assets tell us

| Dimension | Finding (from `/docs` + `/images`) |
|---|---|
| **Name & mark** | `SUTRADHAGA` wordmark in warm charcoal; copper/terracotta accent on the **D**; needle-and-thread loops into a quiet heart above. Also works reversed in **white** over photography. |
| **Tagline** | *Woven from Heritage. Designed for Tomorrow.* |
| **Vision** | *"To preserve and reimagine India's rich weaving traditions by creating authentic, high-quality, unique designs that honour the discerning tastes of traditional connoisseurs while inspiring the curiosity of younger generations."* |
| **Tonality** (brand film) | Elegant, timeless, emotionally rich. Craftsmanship as art, heritage as luxury, exclusivity. *"Each thread, a whisper from generations past."* |
| **World / place** | Banaras (Varanasi) — ghats, the Ganga, brass diyas, the loom, the artisan's hands. A strong sense of *place* and *provenance*. |
| **Products** | Jewel-tone handwoven textiles: deep black + antique gold zari, royal blue + gold, teal florals, chartreuse. Detail-dense brocade. Colour lives in the *cloth*, not the page. |
| **Audience** | Two: established connoisseurs (who want legacy) **and** a younger generation (who want soul + modern relevance). |

**Implication:** this is not a "shop." It is a *house*. Each piece carries a story — a weaver, a region, a motif with meaning, a number of days at the loom. The site must feel like a private viewing at an atelier, not a product listing.

---

## 2. Creative Direction — the thesis

> **"The Thread Remembers."** Every garment is presented as a living artifact with provenance — lit like an exhibit, accompanied by its story. The site is a *museum of living heritage* that you can also acquire from.

### The signature (the one memorable thing)
A single **gold zari thread** drawn live as you scroll — an SVG path that stitches sections together and periodically resolves into the needle-and-thread heart from the logo. It is the literal embodiment of *Sutra* (thread) + *Dhaga* (yarn). Used once as a through-line, never as decoration.

### How we avoid the AI-design clichés (per the frontend-design skill)
The skill names three defaults to avoid. The naive heritage build lands on default #1 (cream + serif + terracotta). We route around it deliberately:

- **Not a generic serif.** No Playfair. Display face is chosen for *character* (see §4).
- **Colour comes from the cloth.** The page is a quiet, warm, near-monochrome stage; the saree photography is the colour. Copper is a *precise* interactive accent (the thread, links, focus) — never a background wash.
- **Two registers, not one flat look.** Editorial sections alternate between **"Vault"** (warm near-black, gold-lit — for products and drama) and **"Atelier"** (warm raw-silk parchment with indigo ink — for reading and craft). This rhythm is itself the identity and keeps it off any single template.

### One justified aesthetic risk
A **3D draped-silk moment** (one, not everywhere): the hero features real-time cloth that catches light and responds subtly to the cursor — fabric you almost want to touch. Justification: the entire brand promise is *tactility and craft*; a flat hero undersells handwoven silk. It degrades gracefully to a cinematic video/still on low-power devices and respects reduced-motion.

---

## 3. Design System — tokens

> Final hexes get tuned against real photography during build; these set the intent.

**Colour**
- `ink` — warm near-black canvas (Vault) — ~`#16130F`
- `parchment` — warm raw-silk ivory (Atelier) — ~`#F4EDE1`
- `zari` — antique woven gold (metallic gradient, used sparingly) — ~`#C6A152` → `#E8CE86`
- `copper` — brand accent / interactive / the thread — ~`#C2632C`
- `indigo` — ink-blue for Atelier text & accents (pulls from the blue saree) — ~`#1E2A4A`
- Jewel pops (royal blue, teal, chartreuse) are **borrowed from product imagery**, not fixed brand colours.
- Strict contrast targets (WCAG AA) on every text/background pairing.

**Typography** (recommended; alternatives in §10)
- **Display:** `Fraunces` — high-contrast old-style with optical "soft/wonky" character; couture warmth without the Playfair cliché.
- **Body / long-form:** a quiet editorial pairing — `Newsreader` (serif) for stories, a refined grotesque (`Hanken Grotesk`) for UI/labels.
- **Indic accent:** `Tiro Devanagari` for सूत्रधागा and motif names — authentic, not decorative.

**Space & layout**
- Generous, asymmetric editorial grid. Whitespace as luxury. Large type scale, restrained UI chrome.
- Zero-to-soft radius; hairline gold rules used intentionally (not as a broadsheet default).

**Motion**
- Slow, weighted easing (silk, not snappy). Smooth scroll (Lenis). Scroll-choreographed reveals. Zari "shimmer" sweep on hover. Everything behind `prefers-reduced-motion`.

---

## 4. Information Architecture

| Route | Purpose / experience |
|---|---|
| `/` **Home** | The thesis. 3D/cinematic hero → brand-film moment → 3 featured *stories* → vision → craft teaser → atelier CTA. The gold thread runs the whole scroll. |
| `/collection` **The Collection** | Minimal, gallery-style. Each card is a story teaser, not a SKU. Subtle filters: drape, region, occasion, colour. |
| `/piece/[slug]` **The Piece** | The heart of the site. Exhibit-grade product page: textile hero + deep zoom, **provenance** (weaver, region, loom, days woven), **motif meaning**, materials & care, styling, and *acquire / enquire*. |
| `/craft` **The Craft** | The Banaras weaving story, the looms, the artisans; the brand film embedded. (Draws on the Benarasi-sarees doc.) |
| `/house` **The House** | Vision, philosophy, the people behind it. |
| `/journal` **Journal** | Editorial stories (the carousel/long-form content lives here). |
| `/atelier` **Atelier / Book a Viewing** | Concierge: private viewing requests, bespoke enquiries, contact. |
| `/cart` + checkout **or** enquiry | Commerce flow — *model is an open decision, see §10.* |
| Account | Optional, later phase. |

---

## 5. The Product as a Story — content model

Each piece is authored against this schema so the catalogue is story-rich and consistent:

```
Piece
  title, slug, oneLineStory
  region (e.g. Banaras), weaveType (e.g. Katan silk brocade)
  weaver / karigar (name or atelier), daysOnLoom
  motif: { name, meaning, origin }
  palette: [colours], materials, zariType
  gallery: [hi-res images + macro detail shots], optional 360 / drape video
  care, dimensions
  price | priceOnRequest, availability (one-of-one? limited?)
  story: long-form (MDX) — the narrative
  styling: how to wear / pair
```

Authored content (story, craft, journal) draws directly from the brand docs you already have.

---

## 6. Signature Interactions & 3D (tasteful, not everywhere)

1. **Scroll-stitched gold thread** — the through-line (SVG path on scroll).
2. **3D draped silk hero** — one cursor-reactive cloth moment (graceful fallback).
3. **The unfurl** — on a Piece page, the saree reveals as if being unrolled for you.
4. **Macro zoom** — inspect the weave up close (the detail is the luxury).
5. **Zari shimmer** — subtle gold sweep on interactive elements.

All optional-enhancement layered on a fast, accessible base — never required for content or purchase.

---

## 7. Tech & Architecture (recommended)

- **Framework:** Next.js (App Router) + TypeScript — SEO, image optimisation (critical for detail-dense textiles), Vercel-native.
- **Styling:** Tailwind CSS with the token system above + a small custom layer.
- **Motion:** Framer Motion + Lenis (smooth scroll); GSAP/ScrollTrigger only if the thread choreography needs it.
- **3D:** React Three Fiber / Three.js for the single hero moment (lazy-loaded, code-split, fallback asset).
- **Content/Catalogue:** Start with typed local content + MDX stories (fast, version-controlled, zero infra). **Upgrade path:** Sanity CMS when you want non-developers to edit. — *open decision, §10.*
- **Commerce:** Razorpay (India-first) or Stripe, wrapped in concierge language; or pure enquiry/appointment. — *open decision, §10.*
- **Hosting:** Vercel (preview URLs per change; we can wire this up).
- **Quality baked in:** responsive from 360px → ultrawide, visible keyboard focus, reduced-motion paths, optimised/lazy imagery, Core Web Vitals budget, semantic SEO + Open Graph.

---

## 8. Build Phases (after approval)

1. **Foundation** — repo/scaffold in `/website`, design tokens, typography, layout primitives, the two registers (Vault/Atelier), nav/footer, the gold-thread system.
2. **Home** — full hero (3D + fallback), brand-film section, featured stories, vision, craft teaser. The wow pass.
3. **The Piece + Collection** — product experience, provenance, zoom, story; gallery grid + filters; 2–3 real pieces seeded from your images.
4. **Craft / House / Journal** — editorial pages from brand content.
5. **Commerce / Concierge** — cart + checkout *or* enquiry/booking (per §10).
6. **Polish & ship** — performance, accessibility audit, SEO/OG, responsive QA, deploy.

Each phase ends with a reviewable preview.

---

## 9. Out of scope for v1 (flagged for later)
Full user accounts & order history, multi-currency, inventory/ERP integration, reviews/UGC, blog comments, multi-language UI (Indic accent is decorative in v1). All are clean future additions.

---

## 10. Decisions — LOCKED ✓

1. **Commerce model → Concierge only.** No cart/checkout. Every piece is an *enquiry* / "Book a private viewing" / bespoke request. The most exclusive, high-touch path — fully aligned with "an experience, not buy-and-sell."
2. **Aesthetic → "The Thread Remembers."** Vault (warm near-black, gold-lit) + Atelier (raw-silk parchment + indigo) registers; colour from the cloth; copper as precise accent; the gold thread stitches the scroll.
3. **Content → Local typed content + MDX.** Version-controlled, zero infra; clean migration path to a CMS later.
4. **Scope → Full site in one pass.** Build every page in the IA (§4), then a dedicated polish/perf/a11y pass.

---

*Decisions locked. Proceeding to scaffold `/website` and build.*
