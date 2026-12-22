# dotme — Portfolio de Tomás Vogel

Portfolio personal de [Tomás Vogel](https://tomasvogel.vercel.app/), orientado a roles de **Forward Deployed Engineer / Solutions & Implementation Engineer**. Presenta experiencia, casos de despliegue, competencias y evidencia técnica en un sitio estático, bilingüe y rápido.

**Demo:** https://tomasvogel.vercel.app/

## Resumen

Este repositorio contiene el código fuente de mi portfolio profesional. El sitio está pensado para comunicar perfil técnico-comercial: discovery con clientes, diseño de soluciones, integraciones, despliegue en producción y entrega end-to-end.

El contenido (ES/EN) está centralizado en una única fuente de datos tipada, lo que permite actualizar el portfolio sin tocar la estructura de los componentes.

## Características

- **Bilingüe (ES/EN)**: cambio de idioma en cliente, con persistencia en `localStorage` y detección inicial del idioma del navegador.
- **Contenido data-driven**: toda la información del perfil vive en [`src/data/profile.ts`](src/data/profile.ts) (tipado con TypeScript).
- **Secciones orientadas a conversión técnica**:
  - Hero con propuesta de valor, disponibilidad, CTA y links directos.
  - Highlights con métricas clave (experiencia, track record en Fiverr, proyectos long term, inglés C2).
  - Casos de despliegue (problema → decisión técnica → integración/infra → resultado).
  - Experiencia profesional.
  - Competencias técnicas.
  - Formación, certificaciones y disponibilidad/habilitantes operativos.
  - Footer de contacto.
- **Descarga de CV por perfil**: dropdown con múltiples versiones de CV (FDE, IT/OT, Backend, Full Stack, BI/Data, Infra, DevOps) servidas desde `public/`.
- **Copiar email** con feedback en la UI.
- **Métricas de GitHub** generadas por script desde la API de GitHub:
  - agrega actividad de repos propios y colaboraciones;
  - contabiliza solo commits/líneas/lenguajes atribuibles al usuario;
  - no guarda nombres de repositorios privados en el JSON generado.
- **SEO / social**: metadatos Open Graph y Twitter Card, imagen OG, favicon.
- **Performance**: sitio estático generado con Astro, imagen de perfil optimizada con `astro:assets`.
- **Analytics**: integración con Vercel Analytics.

## Stack

- [Astro 5](https://astro.build/) (output estático)
- [TypeScript](https://www.typescriptlang.org/)
- CSS propio (`src/styles/global.css`)
- [Vercel Analytics](https://vercel.com/analytics)
- Font Awesome (iconos) + Google Fonts (Plus Jakarta Sans)

## Estructura del proyecto

```text
.
├── public/                     # Assets estáticos (favicon, OG image, CVs PDF)
├── scripts/
│   └── github-metrics.mjs      # Genera métricas agregadas de GitHub
├── src/
│   ├── assets/                 # Imágenes procesadas por Astro
│   ├── components/             # Secciones y componentes UI
│   │   ├── Hero.astro
│   │   ├── Highlights.astro
│   │   ├── CaseStudies.astro
│   │   ├── Experience.astro
│   │   ├── Skills.astro
│   │   ├── Education.astro
│   │   ├── Footer.astro
│   │   ├── CvDropdown.astro
│   │   ├── LanguageToggle.astro
│   │   └── MountainBackdrop.astro
│   ├── data/
│   │   ├── profile.ts          # Contenido ES/EN (fuente de verdad)
│   │   └── github-metrics.json # Métricas generadas (sin nombres de repos privados)
│   ├── layouts/
│   │   └── BaseLayout.astro    # HTML base + metadatos + fonts
│   ├── pages/
│   │   └── index.astro         # Página principal
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Requisitos

- Node.js 18+ (recomendado: versión LTS actual)
- npm

## Desarrollo local

```bash
# 1) Instalar dependencias
npm install

# 2) Levantar entorno de desarrollo
npm run dev
```

La app queda disponible en el servidor local que indique Astro (por defecto `http://localhost:4321`).

## Scripts

```bash
npm run dev       # Servidor de desarrollo
npm run build     # Build estático en dist/
npm run preview   # Previsualiza el build localmente
```

## Métricas de GitHub

El archivo [`src/data/github-metrics.json`](src/data/github-metrics.json) se genera con [`scripts/github-metrics.mjs`](scripts/github-metrics.mjs).

El script consulta la API de GitHub y produce métricas agregadas (commits propios, líneas +/- , repos analizados, PRs mergeadas, lenguajes ponderados por autoría, etc.). Para proteger privacidad, **no incluye nombres de repositorios privados**.

### Configuración

1. Copiá el archivo de ejemplo:

   ```bash
   cp .env.example .env
   ```

2. Cargá un Personal Access Token de solo lectura en `.env`:

   ```env
   GITHUB_TOKEN=tu_pat_de_solo_lectura
   ```

   Permisos mínimos sugeridos:
   - **Fine-grained PAT**: `Metadata: read`, `Contents: read`, `Commit statuses/Commits: read` sobre los repositorios a incluir.
   - **Classic PAT**: scope `repo` (solo lectura en la práctica; usá el token con criterio mínimo).

3. Generá el JSON:

   ```bash
   node scripts/github-metrics.mjs
   ```

> Nota: `.env` está ignorado por git. No commitees tokens.

## Personalización

- **Contenido y textos (ES/EN):** editar [`src/data/profile.ts`](src/data/profile.ts).
- **Foto de perfil:** reemplazar `src/assets/pp.jpeg`.
- **CVs:** reemplazar/agregar PDFs en `public/` y actualizar la lista `contact.cvs` en `profile.ts`.
- **Metadatos / OG:** ajustar `src/layouts/BaseLayout.astro` y `public/og-image.png`.
- **Estilos:** `src/styles/global.css` y estilos scoped en cada componente.

## Deploy

El proyecto está configurado como sitio estático (`output: 'static'` en `astro.config.mjs`). El build genera la carpeta `dist/`.

Despliegue típico en Vercel:

- Build command: `npm run build`
- Output directory: `dist`

## Licencia

Este proyecto está distribuido bajo la licencia MIT. Ver [LICENSE](LICENSE).

---

Hecho por [Tomás Vogel](https://github.com/ltomyv).
