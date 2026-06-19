# Manu Babu Arja — Portfolio

A dark-themed, glassmorphic developer portfolio built with Next.js 15 (App
Router), TypeScript, Tailwind CSS, and Framer Motion.

## Before you deploy — fill these in

This was generated from your resume, but a few things were requested in the
brief that aren't on your resume. Don't ship these as-is:

1. **Two project entries are placeholders**: "AI-Powered Virtual Trial Room"
   and "AI Recommended Closet System" in `lib/data.ts` (`projects` array,
   `placeholder: true`). They render with a visible amber "placeholder"
   badge so they can't accidentally go live looking finished. Replace the
   description, stack, and links — or delete the entries — before deploying.
2. **Competitive programming stats** (`cpProfiles` in `lib/data.ts`) are
   placeholders — add your real LeetCode/CodeChef/Codeforces handles and
   stats.
3. **Testimonials** (`testimonials` in `lib/data.ts`) are placeholders —
   swap in real quotes, or remove the section from `app/page.tsx`.
4. **Assets**: drop `resume.pdf`, `favicon.ico`, and `og-image.png` into
   `/public` — see `public/README_ASSETS.txt`.
5. **Contact form**: currently falls back to opening the visitor's email
   client (`mailto:`) on submit — see "Wiring the contact form" below for a
   real backend option.
6. **Domain**: `siteUrl` in `app/layout.tsx`, `app/sitemap.ts`, and
   `app/robots.ts` is set to a placeholder `https://manubabu.dev`. Update it
   to your real deployed domain once you have one.

## Project structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout, fonts, SEO metadata, JSON-LD
│   ├── page.tsx             # Composes all sections
│   ├── globals.css          # Design tokens, glassmorphism utilities
│   ├── sitemap.ts           # Dynamic sitemap.xml
│   ├── robots.ts            # robots.txt
│   ├── loading.tsx          # Route-level loading fallback
│   └── not-found.tsx        # Custom 404
├── components/
│   ├── Hero.tsx              About.tsx           Skills.tsx
│   ├── Projects.tsx          CompetitiveProgramming.tsx
│   ├── Experience.tsx        Achievements.tsx    GithubStats.tsx
│   ├── Testimonials.tsx      Contact.tsx         Footer.tsx
│   ├── Navbar.tsx             ScrollProgress.tsx  CursorEffect.tsx
│   ├── ParticlesBackground.tsx LoadingScreen.tsx  ThemeToggle.tsx
│   └── ErrorBoundary.tsx
├── lib/data.ts               # All resume content — single source of truth
├── types/index.ts            # Shared TypeScript interfaces
└── public/                   # Static assets (add resume.pdf, favicon, og-image)
```

All content lives in `lib/data.ts`. To update anything — bio, skills,
projects, experience — edit that file; the components just render it.

## Installation

Requires Node.js 18.18+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Deployment (Vercel)

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: Vercel auto-detects **Next.js** — no config needed.
4. Add any environment variables (e.g. a contact-form API key, see below)
   under Project Settings → Environment Variables.
5. Click **Deploy**. Vercel builds and assigns a `*.vercel.app` URL.
6. Optional: add a custom domain under Project Settings → Domains, then
   update `siteUrl` in `app/layout.tsx`, `app/sitemap.ts`, and
   `app/robots.ts` to match.

Alternatively, via CLI:

```bash
npm i -g vercel
vercel
```

## Wiring the contact form to a real backend

The form in `components/Contact.tsx` currently opens the visitor's email
client via a `mailto:` link — it works with zero setup but isn't a true
silent submit. Two straightforward upgrades:

**Option A — Next.js Route Handler + Resend/SMTP**
Create `app/api/contact/route.ts` that accepts a POST body
(`{ name, email, message }`) and sends it via [Resend](https://resend.com)
or your SMTP provider, then update `handleSubmit` in `Contact.tsx` to
`fetch("/api/contact", { method: "POST", body: JSON.stringify(form) })`.

**Option B — Formspree**
Sign up at [formspree.io](https://formspree.io), get a form endpoint, and
point the form's submit handler at it directly — no custom backend needed.

## SEO setup (already wired)

- Per-page `Metadata` API in `app/layout.tsx` (title template, description,
  keywords).
- Open Graph + Twitter Card tags pointing at `/public/og-image.png`.
- JSON-LD `Person` structured data in the document `<head>`.
- Dynamic `sitemap.xml` (`app/sitemap.ts`) and `robots.txt`
  (`app/robots.ts`).
- Semantic HTML landmarks (`header`, `main`, `footer`, `section` with IDs)
  for crawlability and in-page anchor links.

To verify after deploying: run the URL through
[Google's Rich Results Test](https://search.google.com/test/rich-results)
and [Lighthouse](https://pagespeed.web.dev/).

## Performance notes

- Below-the-fold sections (`Projects`, `CompetitiveProgramming`,
  `Experience`, `Achievements`, `GithubStats`, `Testimonials`, `Contact`)
  are code-split via `next/dynamic` in `app/page.tsx`, so the hero and
  above-the-fold content ship first.
- `next/font/google` self-hosts and subsets fonts at build time — no
  render-blocking font requests.
- The particle background and cursor effect both check
  `prefers-reduced-motion` and skip animation/`requestAnimationFrame` work
  entirely when it's set, and the cursor effect also skips on touch
  devices.
- GitHub stats are loaded as lazy (`loading="lazy"`) external images rather
  than client-side API calls, so there's no extra JS bundle cost.
- For production, consider running `next build` with the bundle analyzer
  (`@next/bundle-analyzer`) if you add heavier dependencies later, and
  compress/resize `og-image.png` before adding it (under ~200KB, exactly
  1200×630).

## Accessibility

- Visible focus rings (`:focus-visible`) on all interactive elements.
- `prefers-reduced-motion` respected globally (animations reduced to
  effectively instant) and individually in the canvas/cursor effects.
- Semantic landmarks and heading hierarchy (`h1` in Hero, `h2` per
  section).
- Alt text on all images; decorative elements (particles, cursor glow,
  scroll progress bar) marked `aria-hidden`.
- Color contrast: body text uses `#E8EAF0` / `#8B92A8` against a `#0A0E17`
  base, both comfortably above WCAG AA for body text.

## Tech stack

Next.js 15 · React 18 · TypeScript · Tailwind CSS · Framer Motion ·
lucide-react icons
