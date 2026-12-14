# Portfolio Web IT/OT — Design Spec

**Date:** 2026-04-06  
**Status:** Approved (design) — pending spec review  
**Owner:** Tomás Vogel  
**Target:** Mining / Oil & Gas recruiters and hiring managers (IT/OT, industrial telecom, critical infrastructure)

## 1. Goal

Create a minimalist, easy-to-read personal portfolio / presentation card website for Tomás Vogel, positioned for **Mining and Oil & Gas** roles. The site must communicate the IT/OT + industrial telecom + critical infrastructure profile clearly on mobile and desktop, with a calm earth-tone visual identity and a subtle mountain silhouette backdrop.

## 2. Context & Inputs

- **Workspace:** `C:\PROJECTS\dotme` (no existing app; new project).
- **Base reference:** `tom_s_vogel_ingenier_a_it_ot_redes_y_sistemas_cr_ticos.html` (content/structure inspiration only; not reused as-is).
- **Primary content source:** `CVs/CV Tomas Vogel - Ingeniero IT-OT y Telecomunicaciones Industriales.pdf` (target CV). Text extracted during brainstorming for content mapping.
- **Photo asset:** `pp.jpeg` (formal, 1:1). Model cannot preview image; it will be included as an optimized asset with rounded borders.
- **Other CVs in `CVs/`:** present but not linked as primary; only IT/OT CV is the main download.

## 3. Decisions (from brainstorming)

- **Classification:** Architectural (new Astro project/site).
- **Tone:** Sober/corporate, direct for HR/recruiters. No “spec/verbose/trace” identity from the base.
- **Language:** Bilingual **ES/EN** with a discreet toggle. Default: browser language (`en` if `navigator.language` starts with `en`, otherwise `es`); preference persisted in `localStorage`.
- **Background:** No stock image. **Coded SVG component** with layered mountain/cordillera silhouettes (subtle), used as hero backdrop.
- **Photo:** Included, discreet, 1:1, rounded borders.
- **Structure:** Single-page, confirmed (Section 2 below).
- **Approach:** **A — Astro static + custom CSS tokens + typed content file** (selected over i18n-routed variant).
- **Downloadable CV:** `CVs/CV Tomas Vogel - Ingeniero IT-OT y Telecomunicaciones Industriales.pdf`, copied to `public/Tomas_Vogel_CV_ITOT.pdf`.
- **Contact (confirmed):** `ingtomasvogel@gmail.com` · `+54 343 512-0429` · GitHub `https://github.com/ltomyv` · LinkedIn `https://linkedin.com/in/tomasvogel` · Credly `https://www.credly.com/badges/f77b3d45-dad1-43ae-a338-26b139567bb3`.

## 4. Visual Direction

### 4.1 Palette (user-provided, role-mapped)

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#F3E9DF` | Main background (warm, calm) |
| `--ink` | `#2A1F1A` | Primary text / headings |
| `--brown` | `#6B3F2A` | Secondary text / rules / subtle UI |
| `--accent` | `#C56B45` | Primary accent (CTAs, links, bullets, hover) |
| `--slate` | `#2F4F4F` | Secondary accent (field/roster badges, small details, mountain layer) |

All text/background combinations must meet WCAG AA contrast. Primary body text uses `--ink` on `--bg`.

### 4.2 Typography

- **Primary:** Plus Jakarta Sans (weights 400/500/600/700), `display=swap`, preconnected Google Fonts.
- No monospace/spec aesthetic. Hierarchy via size/weight/spacing.
- Base size comfortable for reading (16-18px body), generous line-height.

### 4.3 Layout & Feel

- Single centered column, max-width ~1040px, generous whitespace.
- Mobile-first responsive (360px up to desktop).
- Sections separated by soft rules (`--brown` at low opacity).
- Calm, sober, professional. No neon, no loud gradients, no noisy animation.
- Visible focus styles using `--accent`.

### 4.4 Mountain Backdrop (coded SVG)

- Component: `MountainBackdrop.astro` (inline SVG).
- 3 layered cordillera/mountain silhouettes positioned at the bottom of the hero section, full-width, subtle.
- Colors derived from palette (`#2A1F1A`, `#6B3F2A`, `#2F4F4F`) with low opacities; does not compete with text.
- Decorative only (`aria-hidden="true"`, no meaningful content).

### 4.5 Hero Composition

- **Desktop:** two-column feel (text left, photo right) within hero; **mobile:** stacked (photo near name, compact).
- Photo: `pp.jpeg` optimized via Astro `<Image />`, 1:1 aspect, large border-radius (rounded), discreet/moderate size.
- Content: name, role, short summary (2-3 lines), location + availability (site/roster/relocation), CTAs.
- CTAs: primary button “Descargar CV” (`--accent`), secondary outline “Copiar email” / “Copy email”, text links (LinkedIn, GitHub, Credly).

## 5. Page Structure & Content

Single page (`index.astro`) with sections in this order:

### 5.1 Hero
- **Name:** Tomás Vogel
- **Role (ES):** Ingeniero IT/OT & Telecomunicaciones Industriales
- **Role (EN):** IT/OT & Industrial Telecommunications Engineer
- **Summary (ES):** Ingeniero en Sistemas de Información (cursada completa), CCNA e inglés C2. Más de 5 años desplegando infraestructura crítica, redes físicas, servidores Linux/Windows y telemetría en tiempo real. Especializado en convergencia IT/OT para entornos industriales. Disponible para viajes a sitio, relocalización y esquemas roster.
- **Summary (EN):** Information Systems Engineer (coursework completed), CCNA and C2 English. 5+ years deploying critical infrastructure, physical networks, Linux/Windows servers, and real-time telemetry. Specialized in IT/OT convergence for industrial environments. Available for site travel, relocation, and roster rotations.
- **Meta:** Entre Ríos, Argentina · Disponibilidad viajes a sitio / relocalización · Roster 14x14 · 21x7
- **Actions:** Download CV (PDF) · Copy email · LinkedIn · GitHub · Credly

### 5.2 Highlights (4 items)
- `5+ años` / `5+ years` — Sistemas e infraestructura en producción / Production systems & infrastructure
- `250+ CCU` — Operación en tiempo real (600+ DAU) / Real-time operations (600+ DAU)
- `Inglés C2` / `C2 English` — EF SET bilingüe / EF SET bilingual
- `Campo & roster` / `Field & roster` — Licencia · aptitud +4.000 msnm · 14x14/21x7

### 5.3 Experience (5 entries, chronological relevance as per IT/OT CV)
1. **Sanatorio Adventista del Plata** — Ingeniero de Infraestructura IT y Sistemas (Práctica Profesional Supervisada, 400 hs) · Dic 2025 – Abr 2026 · Entorno hospitalario misión crítica 24/7.
   - Infraestructura física de red: cableado estructurado, switches, patch panels, diagnóstico Tier-3.
   - USMA: plataforma Docker para orquestación de red e identidades; integración AD (LDAPS), sistemas internos y telemetría Fortinet vía REST API.
   - Entornos aislados y tolerantes a fallos; continuidad operativa 24/7.
2. **Universidad Adventista del Plata** — Ayudante de Cátedra, Redes y Telecomunicaciones II · 2025.
   - Laboratorios de switching, routing, subredes/VLANs, configuración de equipos y diagnóstico.
3. **Inmosimple** (inmosimple.com.ar) — Ingeniero de Infraestructura y Sistemas · Feb 2026 – Presente · SaaS B2B2C.
   - Infraestructura Linux productiva con Docker y Nginx; aislamiento, SSL automatizado, alta disponibilidad.
   - Pipelines de datos asíncronos (reintentos, idempotencia, monitoreo) y CI/CD.
4. **ElOrigen Company** (España, remoto) — Administrador de Sistemas e Infraestructura · Nov 2024 – Jun 2025.
   - Windows Server alta concurrencia: 250+ CCU, 600+ DAU, baja latencia.
   - Triage/RCA de incidentes en vivo, sync de estado en tiempo real, tuning CPU/memoria, administración MySQL/PostgreSQL.
5. **Fiverr** (EE. UU., Canadá, Europa, remoto) — Ingeniero de Sistemas y Automatización · Jun 2021 – May 2025.
   - 60+ módulos de servidor, automatizaciones e integraciones API; SDLC completo; 4.9/5.0 promedio por 4 años; comunicación técnica en inglés.

*Display: clean list/cards, no filters, no accordion required, no verbose/spec mode. All visible.*

### 5.4 Skills (3 groups)
- **Redes & OT / Telecom:** Cisco CCNA (L2/L3, VLANs, routing), RF/enlaces inalámbricos, cableado estructurado, fibra óptica, patch panels, monitoreo de red y telemetría (SCADA networking).
- **Seguridad & Sistemas:** Fortinet (FortiOS/REST API), segmentación IT/OT, AD (LDAPS), SSL/TLS, RBAC; Linux (Ubuntu/Debian), Windows Server, Docker, Nginx, CI/CD, Git/GitHub Actions.
- **Backend & Datos:** Python (FastAPI), Node.js/TypeScript, PostgreSQL, MySQL, optimización SQL, sincronización en tiempo real, diagnóstico root-cause Tier-3.

### 5.5 Education, Certifications & Field Clearances
- **Ingeniería en Sistemas de Información (B.Eng.)** — Universidad Adventista del Plata (2020–2026). Cursada 100% aprobada; últimos finales en curso (graduación: mayo).
- **Analista en Sistemas de Información** — Universidad Adventista del Plata (Graduado, 2025).
- **Cisco CCNA — Switching, Routing and Wireless Essentials** (Jul 2025). Credly badge link.
- **EF SET English Certificate — C2 Proficient (Bilingual).** Spanish (native), English (C2).
- **Habilitantes operativos:** Licencia Nacional de Conducir vigente; aptitud médica para campo y gran altura geográfica (+4.000 msnm); disponibilidad roster 14x14/21x7, viajes a sitio, guardias on-call.

### 5.6 Footer / Contact
- Email (copy action) · Phone `+54 343 512-0429` · GitHub · LinkedIn · Credly
- `© 2026 Tomás Vogel`

## 6. Architecture

### 6.1 Tech
- **Astro** (latest stable at implementation time), static output.
- No UI framework, no Tailwind, no i18n library.
- Plain CSS with custom properties in `src/styles/global.css`.

### 6.2 File Structure
```text
dotme/
  astro.config.mjs
  package.json
  tsconfig.json
  .gitignore
  public/
    Tomas_Vogel_CV_ITOT.pdf
    favicon.svg
  src/
    assets/
      pp.jpeg
    layouts/
      BaseLayout.astro
    components/
      Hero.astro
      MountainBackdrop.astro
      Highlights.astro
      Experience.astro
      Skills.astro
      Education.astro
      Footer.astro
      LanguageToggle.astro
    data/
      profile.ts
    styles/
      global.css
    pages/
      index.astro
  docs/
    superpowers/specs/2026-04-06-portfolio-itot-design.md
```

### 6.3 Content Model (`src/data/profile.ts`)
- Single typed source of truth exporting localized content for `es` and `en`.
- Shape (conceptual): `meta`, `hero`, `highlights[]`, `experience[]`, `skills[]`, `education[]`, `certifications[]`, `clearances[]`, `contact`.
- Components receive/render data from the default locale (`es`) at build time; a small client script handles toggle.

### 6.4 i18n Mechanism
- Default server-rendered language: `es` (ensures meaningful no-JS content and matches primary audience).
- On load, client script: reads `localStorage.lang` else uses `navigator.language` (`en` prefix => `en`, else `es`); if `en`, applies EN strings.
- Toggle button updates `document.documentElement.lang`, visible labels, and text content via `data-i18n` keys / embedded JSON payload.
- Preference stored in `localStorage`.
- Language toggle is discreet, placed in a simple top header bar (top-right), not sticky-required.

### 6.5 Assets
- `pp.jpeg` imported from `src/assets/` and rendered with Astro `<Image />` for optimization (responsive size/format). Displayed 1:1 with rounded corners.
- CV PDF served from `public/` with a clean filename.
- Favicon: simple SVG in brand palette.

## 7. Accessibility & Quality

- Semantic landmarks: `header`, `main`, `section`, `footer`.
- One `h1` (name). Section headings in order.
- Alt text for photo (e.g., "Foto de Tomás Vogel" / "Photo of Tomás Vogel").
- Keyboard-accessible controls (toggle, copy email button).
- Visible focus states.
- `aria-label` on language toggle and icon-only controls.
- Decorative SVG marked `aria-hidden="true"`.
- External links: `rel="noopener noreferrer"` + `target="_blank"` where appropriate.

## 8. Verification (Definition of Done)

- `npm run build` completes without errors.
- `npm run dev` manual check: content renders, photo loads optimized and rounded, mountain SVG visible but subtle, ES/EN toggle works (default + persistence), “Descargar CV” downloads correct PDF, “Copiar email” copies address with feedback, external links work.
- Responsive check at 360px and >=1024px: no horizontal overflow, readable spacing.
- Basic contrast sanity check against palette (body text `#2A1F1A` on `#F3E9DF` passes AA).

## 9. Out of Scope (YAGNI)

- No backend, contact form, analytics, CMS, blog, or multi-page routing.
- No `/en` route (toggle-only i18n).
- No complex animations/parallax.
- No “verbose/spec/trace” mode, no scope filters.
- No unit test suite (static content site); verification is build + functional review.
- No extra CV downloads beyond the primary IT/OT PDF.

## 10. Risks / Notes

- **Photo size:** original `pp.jpeg` is ~2.4MB; must be optimized via Astro image pipeline (not served raw).
- **PDF filename:** source filename contains spaces/accents; publish as clean ASCII filename in `public/`.
- **Content encoding:** extracted PDF text had accent mojibake in terminal; final site content must use correct Spanish accents/UTF-8 (authoritative source is the CV meaning, verified by user-approved content in this spec).
- **No git repo:** workspace is not a git repository; committing the spec is skipped unless requested.

## 11. Handoff

After user reviews and approves this spec, invoke **writing-plans** to create the implementation plan. Do not start implementation before plan approval/execution-method selection per architectural path.
