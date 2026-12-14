# Portfolio Web IT/OT Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a minimalist, bilingual (ES/EN) single-page Astro portfolio for Tomás Vogel, targeted at Mining/Oil & Gas IT/OT roles, using the approved earth-tone palette and a coded mountain-silhouette backdrop.

**Architecture:** Static Astro site (no UI framework, no Tailwind). Content lives in a single typed `src/data/profile.ts` (ES/EN). Components render ES by default at build time; a small inline client script handles language toggle (navigator/localStorage) and copy-email. Photo is optimized via `astro:assets`; CV is served from `public/`.

**Tech Stack:** Astro (static), TypeScript (strict), plain CSS custom properties, Google Fonts (Plus Jakarta Sans), Astro `<Image />`.

**Spec:** `docs/superpowers/specs/2026-04-06-portfolio-itot-design.md`

## Global Constraints

- Palette roles (exact): `--bg:#F3E9DF` (background), `--ink:#2A1F1A` (primary text/headings), `--brown:#6B3F2A` (secondary text/rules), `--accent:#C56B45` (CTAs/links/bullets/hover), `--slate:#2F4F4F` (secondary accent: field/roster badges/details/mountain layer).
- Tone: sober/corporate, direct for HR/recruiters. No verbose/spec/trace mode, no scope filters, no noisy animation.
- Bilingual ES/EN toggle; default = `navigator.language` starts with `en` ? `en` : `es`; fallback `es`; persist in `localStorage` key `lang`.
- One page only. No backend, no form, no analytics, no CMS, no `/en` route.
- Photo `pp.jpeg` (formal 1:1) displayed discreet, 1:1, rounded borders; must be optimized (do not serve raw 2.4MB file).
- Downloadable CV: source `CVs/CV Tomas Vogel - Ingeniero IT-OT y Telecomunicaciones Industriales.pdf` published as `public/Tomas_Vogel_CV_ITOT.pdf`.
- Contact (exact): `ingtomasvogel@gmail.com`, `+54 343 512-0429`, `https://github.com/ltomyv`, `https://linkedin.com/in/tomasvogel`, `https://www.credly.com/badges/f77b3d45-dad1-43ae-a338-26b139567bb3`.
- Mountain backdrop: coded inline SVG, 3 layered cordillera silhouettes at bottom of hero, full-width, subtle, `aria-hidden="true"`.
- Keep existing user files in place (`tom_s_vogel_ingenier_a_it_ot_redes_y_sistemas_cr_ticos.html`, `CVs/`, root `pp.jpeg`); do not delete them.

## Review Focus

- `navigator.language`/`localStorage` unavailable or `en-US`/`en-GB` variants: toggle defaults/persists correctly and page remains readable in ES when JS is disabled (ES server-rendered baseline).
- Copy-email on non-HTTPS/older clipboard API: button falls back gracefully (e.g. `document.execCommand`/visible mailto) and gives user feedback.
- Photo asset path/import: build must optimize `pp.jpeg` (no reference to `/pp.jpeg` raw 2.4MB in `public/`); missing/wrong import fails build.
- Spanish accents/UTF-8: all visible ES copy uses correct accents (Ingeniería, Telecomunicaciones, crític a/critical wording as in spec, etc.), not mojibake.
- Mobile 360px: no horizontal overflow; hero photo + CTAs + mountain SVG scale without covering text.

---

## File Map

- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore` — Astro project scaffold.
- Create: `public/favicon.svg` — small brand favicon.
- Create: `public/Tomas_Vogel_CV_ITOT.pdf` — published CV (copied from `CVs/`).
- Create: `src/assets/pp.jpeg` — photo asset for Astro image optimization (copied from root).
- Create: `src/styles/global.css` — tokens/reset/base/utility styles.
- Create: `src/layouts/BaseLayout.astro` — HTML shell, meta, fonts, global CSS.
- Create: `src/data/profile.ts` — typed ES/EN content (single source of truth).
- Create: `src/components/MountainBackdrop.astro` — decorative SVG.
- Create: `src/components/LanguageToggle.astro` — ES/EN toggle control.
- Create: `src/components/Hero.astro` — hero, photo, CTAs, backdrop.
- Create: `src/components/Highlights.astro` — 4 KPI cards.
- Create: `src/components/Experience.astro` — 5 experience entries.
- Create: `src/components/Skills.astro` — 3 skill groups.
- Create: `src/components/Education.astro` — education/certs/clearances.
- Create: `src/components/Footer.astro` — contact/footer.
- Create: `src/pages/index.astro` — page composition + client script (i18n + copy email).

---

### Task 1: Scaffold Astro Project

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`
- Create: `public/favicon.svg`
- Create: `src/pages/index.astro` (minimal placeholder)

**Interfaces:**
- Produces: working Astro project; `npm run build` succeeds; `npm run dev` serves `/`.

- [ ] **Step 1: Create project config files**

Create `package.json` (name `dotme-portfolio`, private, scripts `dev/build/preview` using `astro`), `astro.config.mjs` (default static output), `tsconfig.json` extending `astro/tsconfigs/strict`, `.gitignore` (`node_modules/`, `dist/`, `.astro/`, `.env*`).

- [ ] **Step 2: Create minimal placeholder page and favicon**

Create `src/pages/index.astro` with a minimal HTML document showing "Tomás Vogel" so build has an entry. Create `public/favicon.svg` using palette colors (`#2A1F1A`/`#C56B45` on `#F3E9DF`) with a simple "TV" or geometric mark.

- [ ] **Step 3: Install dependencies**

Run: `npm install`
Expected: `node_modules/` created, `astro` installed.

- [ ] **Step 4: Verify build**

Run: `npm run build`
Expected: build completes and outputs `dist/index.html`.

- [ ] **Step 5: Commit**

```bash
git init
git add package.json package-lock.json astro.config.mjs tsconfig.json .gitignore public/favicon.svg src/pages/index.astro
git commit -m "chore: scaffold astro project"
```

*(If git init is not desired, skip commit and note it; do not commit existing user files like CVs/pp.jpeg/html unless asked.)*

### Task 2: Global Theme and Base Layout

**Files:**
- Create: `src/styles/global.css`
- Create: `src/layouts/BaseLayout.astro`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: Astro scaffold from Task 1.
- Produces: `BaseLayout.astro` with props `{ title: string; description: string; lang?: 'es' | 'en' }`; renders `<html lang={lang}>`, head (charset/viewport/title/description/favicon/fonts preconnect + Plus Jakarta Sans 400/500/600/700), and a `<slot />`. `global.css` defines CSS custom properties for the palette and base typography/reset.

- [ ] **Step 1: Write `src/styles/global.css`**

Define `:root` tokens exactly: `--bg:#F3E9DF; --ink:#2A1F1A; --brown:#6B3F2A; --accent:#C56B45; --slate:#2F4F4F;` plus derived tokens as needed (e.g. `--line: rgba(107,63,42,.18)`, `--max: 1040px`). Include a small reset (box-sizing, margin), body styles (bg/ink, Plus Jakarta Sans stack, line-height), link/button base, focus-visible outline (`--accent`), and `.sr-only` utility. No Tailwind.

- [ ] **Step 2: Write `src/layouts/BaseLayout.astro`**

Implements the props above. Imports `../styles/global.css`. Sets meta description and basic OG (`og:title`, `og:description`, `og:type=website`). Body uses the base styles.

- [ ] **Step 3: Update `src/pages/index.astro` to use BaseLayout**

Render the layout with ES default title/description from the spec (name + role). Keep a single `<main><h1>Tomás Vogel</h1></main>` placeholder.

- [ ] **Step 4: Verify build**

Run: `npm run build`
Expected: PASS. `dist/index.html` contains the title, font link, and `lang="es"`.

- [ ] **Step 5: Commit**

```bash
git add src/styles/global.css src/layouts/BaseLayout.astro src/pages/index.astro
git commit -m "feat: add base layout and theme tokens"
```

### Task 3: Content Model (ES/EN)

**Files:**
- Create: `src/data/profile.ts`

**Interfaces:**
- Produces: exported `type Locale = 'es' | 'en'`; exported `profile` object keyed by locale containing: `meta` (name, location, availabilityLine), `hero` (role, summary, ctaCv, ctaEmail, copied), `highlights[]` (value, label), `experience[]` (org, role, period, location, bullets[]), `skills[]` (title, items[]), `education[]` (title, org, period, note), `certifications[]` (title, issuer, period, url?), `clearances` (title, items[]), `contact` (email, phone, github, linkedin, credly, cvPath), and `ui` labels used by the toggle/sections. Content must match spec Section 5 and use correct Spanish accents/UTF-8.
- Consumes: nothing.

- [ ] **Step 1: Define types and the `profile` export**

Create `src/data/profile.ts` with explicit TypeScript types for the shape above and a `profile` constant with `es` and `en` data. Use exact contact/URL values from Global Constraints. Use spec Section 5 as the authoritative content; keep bullets concrete and sober.

- [ ] **Step 2: Verify typecheck/build**

Run: `npm run build`
Expected: PASS (TypeScript strict). No unused-export/type errors. Spot-check that ES strings contain correct UTF-8 accents (e.g. "Ingeniería", "Telecomunicaciones", "crítica", "líder").

- [ ] **Step 3: Commit**

```bash
git add src/data/profile.ts
git commit -m "feat: add bilingual profile content model"
```

### Task 4: Hero, Mountain Backdrop, Language Toggle, Assets

**Files:**
- Copy: `pp.jpeg` -> `src/assets/pp.jpeg` (keep root original)
- Copy: `CVs/CV Tomas Vogel - Ingeniero IT-OT y Telecomunicaciones Industriales.pdf` -> `public/Tomas_Vogel_CV_ITOT.pdf`
- Create: `src/components/MountainBackdrop.astro`
- Create: `src/components/LanguageToggle.astro`
- Create: `src/components/Hero.astro`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `profile` from `src/data/profile.ts`; Astro `<Image />` for `src/assets/pp.jpeg`; global tokens.
- Produces: `Hero.astro` rendering name, role, summary, location/availability, photo (1:1 rounded), primary CV download link (`/Tomas_Vogel_CV_ITOT.pdf`), secondary copy-email button (`data-copy-email`), external links, and `<MountainBackdrop />`. `LanguageToggle.astro` renders a discreet ES/EN control (`data-lang-toggle`, buttons/options for `es`/`en`). Text nodes that change language carry `data-i18n` keys matching `profile` fields.

- [ ] **Step 1: Copy assets into project locations**

Copy `pp.jpeg` to `src/assets/pp.jpeg`. Copy the IT/OT CV PDF to `public/Tomas_Vogel_CV_ITOT.pdf`. Do not delete originals.

- [ ] **Step 2: Create `MountainBackdrop.astro`**

Inline SVG, full-width, 3 layered mountain silhouettes, palette-derived fills (`--ink`/`--brown`/`--slate`) with low opacity, `aria-hidden="true"`, `focusable="false"`. Positioned to sit at hero bottom (absolute/positioned within hero container). No raster image.

- [ ] **Step 3: Create `LanguageToggle.astro` and `Hero.astro`**

`Hero.astro` uses `profile.es` for default render. Includes `<LanguageToggle />` in a simple top header area. Photo uses `<Image src={pp} alt="Foto de Tomás Vogel" ... />` with square aspect and rounded borders. Primary CTA links to CV path; secondary is a `<button type="button" data-copy-email>`; external links open in new tab with safe rel.

- [ ] **Step 4: Render Hero in `src/pages/index.astro`**

Replace placeholder body with `<Hero />` inside `<BaseLayout>`.

- [ ] **Step 5: Verify build**

Run: `npm run build`
Expected: PASS. `dist/` contains an optimized image asset (hashed filename, not raw `pp.jpeg`) and `Tomas_Vogel_CV_ITOT.pdf`. Confirm no reference to `/pp.jpeg` in `dist/index.html`.

- [ ] **Step 6: Commit**

```bash
git add src/assets/pp.jpeg public/Tomas_Vogel_CV_ITOT.pdf src/components/MountainBackdrop.astro src/components/LanguageToggle.astro src/components/Hero.astro src/pages/index.astro
git commit -m "feat: add hero with photo, mountain backdrop, and assets"
```

### Task 5: Content Sections (Highlights, Experience, Skills, Education, Footer)

**Files:**
- Create: `src/components/Highlights.astro`
- Create: `src/components/Experience.astro`
- Create: `src/components/Skills.astro`
- Create: `src/components/Education.astro`
- Create: `src/components/Footer.astro`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `profile` from `src/data/profile.ts`.
- Produces: semantic sections with stable `id`s (`experience`, `skills`, `education`, `contact`) and `data-i18n` hooks for translatable text. Highlights renders 4 KPIs. Experience renders 5 entries (role/org/period/location/bullets). Skills renders 3 groups. Education renders education + certifications (Credly link) + field clearances. Footer renders contact actions/links and copyright.

- [ ] **Step 1: Create `Highlights.astro`, `Experience.astro`, `Skills.astro`**

Each component imports `profile` and renders ES default. Use clean lists/cards, soft rules, and palette tokens (`--slate` for field/roster badge/detail where appropriate). No filters/accordions.

- [ ] **Step 2: Create `Education.astro` and `Footer.astro`**

Education includes habilitantes (licencia, aptitud +4.000 msnm, roster 14x14/21x7, on-call). Footer includes copy-email button/link, phone, GitHub/LinkedIn/Credly, and copyright.

- [ ] **Step 3: Compose sections in `src/pages/index.astro`**

Render in order: Hero, Highlights, Experience, Skills, Education, Footer inside `<main>`/page layout per semantics.

- [ ] **Step 4: Verify build**

Run: `npm run build`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/Highlights.astro src/components/Experience.astro src/components/Skills.astro src/components/Education.astro src/components/Footer.astro src/pages/index.astro
git commit -m "feat: add experience, skills, education, and footer sections"
```

### Task 6: Client Behavior (i18n + Copy Email) and Final Verification

**Files:**
- Modify: `src/pages/index.astro` (or a small inline script component)
- Modify: `src/components/LanguageToggle.astro` / components with `data-i18n` as needed

**Interfaces:**
- Consumes: `profile` embedded as JSON (or a minimal client payload) and `data-i18n` markers.
- Produces: working ES/EN toggle with default from navigator/localStorage and persistence; copy-email button copies `ingtomasvogel@gmail.com` with visible feedback and mailto fallback.

- [ ] **Step 1: Implement i18n toggle script**

Inline script in `index.astro`: define locale resolution (`localStorage.lang` -> validate `es|en`; else `navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es'`; else `es`). Apply translations by iterating elements with `data-i18n` (text) and `data-i18n-attr` where needed (e.g. alt/aria-label). Update `html[lang]`, toggle active state, persist on click. Wrap in DOMContentLoaded; guard missing `localStorage`.

- [ ] **Step 2: Implement copy-email behavior**

On click of `[data-copy-email]`, attempt `navigator.clipboard.writeText(email)`; on failure fallback to hidden textarea + `execCommand('copy')`; finally show temporary feedback text (ES/EN aware) and revert. No throw on unsupported clipboard.

- [ ] **Step 3: Run final build**

Run: `npm run build`
Expected: PASS.

- [ ] **Step 4: Manual smoke check (dev server)**

Run: `npm run dev -- --host`
Check: page loads at local URL; ES default (or EN when browser/lang forced); toggle switches content and persists on reload; CV downloads; copy-email shows feedback (and fallback path does not throw when clipboard unavailable); photo is rounded 1:1; mountain SVG visible at hero bottom; no horizontal overflow at 360px width; with JS disabled the ES content remains readable.

- [ ] **Step 5: Commit**
First link to the repo https://github.com/lTomyV/dotme

```bash
git add src/pages/index.astro src/components/LanguageToggle.astro src/components/Hero.astro src/components/Footer.astro
git commit -m "feat: add language toggle and contact interactions"
```

*(Add any other files touched for data-i18n hooks.)*

---

## Notes for Implementer

- Prefer copying assets (`cp`) rather than moving the user's originals.
- If `astro` scaffold via CLI is used instead of manual files, do not overwrite existing `CVs/`, `pp.jpeg`, or the base HTML.
- Keep component styles scoped (Astro `<style>`) except tokens/reset in `global.css`.
- Use real UTF-8 Spanish accents in all user-facing ES copy.
- Do not add dependencies beyond Astro unless strictly necessary.
