# AGENTS.md

## Resumen / Overview

Portfolio personal de **Álvaro Estévez Muñoz**, construido con **Astro + Vue**.
Personal portfolio site built with **Astro + Vue**.

Sitio estático, sin SSR, desplegable como archivos estáticos.
Static site, no SSR, deployed as static files.

Single-page (una sola página) con navegación por scroll entre secciones.
Single-page layout with scroll-based navigation between sections.

## Objetivos / Goals

- Portfolio de una página con cada sección separada en un componente propio.
  Single-page portfolio with each section separated into its own component.
- **Sin blog** (eliminado a propósito). No blog (intentionally removed).
- Todas las redes sociales centralizadas en `.env` y consumidas por un módulo de configuración.
  All social links centralized in `.env` and consumed through a single config module.
- Datos del sitio (título, email, localización) también en `.env`, nunca hardcodeados.
  Site data (title, email, location) also in `.env`, never hardcoded.
- Visual: estilo **Persona 3 Reload** (paneles angulares, soportes hexagonales, tipografía condensada, acento cyan `#49d3f2` sobre fondo azul marino `#070b13`, micro-acento rojo SEES `#e6484b`). Aplicado vía tokens en `src/styles/global.css`.
  Visual: **Persona 3 Reload** style (angular panels, hexagonal holders, condensed all-caps typography, cyan `#49d3f2` accent on deep-sea navy `#070b13`, SEES-red micro-accent `#e6484b`). Applied via design tokens in `src/styles/global.css`.
- Tipografías: **Oswald** (títulos/nav/CTAs), **Michroma** (wordmark/números), **Rajdhani** (cuerpo), **IBM Plex Mono** (etiquetas/datos).
  Fonts: **Oswald** (headings/nav/CTAs), **Michroma** (wordmark/numbers), **Rajdhani** (body), **IBM Plex Mono** (labels/data).

## Stack

- **Astro** — framework estático, rutas de archivo, islands.
- **Vue 3** — componentes interactivos (SocialLinks.vue como island).
  Vue 3 — interactive components (`SocialLinks.vue` as an island).
- JS vanilla para scrollspy y animaciones de entrada (dentro de `Layout.astro`), sin librerías.
  Vanilla JS for scrollspy and entry animations (inside `Layout.astro`), no libraries.
- CSS plano con variables CSS para el design system (sin Tailwind por ahora).
  Plain CSS with CSS variables for the design system (no Tailwind for now).

## Comandos / Commands

```bash
npm install        # instala dependencias / install dependencies
npm run dev        # dev server (http://localhost:4321)
npm run build      # build de producción -> ./dist / production build -> ./dist
npm run preview    # previsualiza el build / preview the build
npx astro check    # typecheck + diagnostics
```

## Estructura / Structure

```
public/                     # assets estáticos (images, favicon)
design.md                   # design system normativo (tokens, do/don't) / normative design system
src/
  layouts/
    Layout.astro            # shell global (head, SEO, nav, footer) + JS vanilla (scrollspy, reveal, burbujas)
  components/
    sections/               # una carpeta/fichero por sección del sitio
      Hero.astro
      About.astro
      Services.astro
      Skills.astro
      Ai.astro
      Portfolio.astro
      Contact.astro
    ui/                     # primitivas de diseño reutilizables
      Panel.astro
      SectionTitle.astro
      SocialLinks.vue
  config/
    social.ts               # único punto de acceso a redes sociales / single access to social links
    site.ts                 # datos del sitio (título, email, localización)
    services.ts             # datos de servicios
    skills.ts               # datos de habilidades
    ai.ts                   # datos de la sección de desarrollo con IA
    projects.ts             # datos de proyectos del portfolio
  styles/
    global.css              # tokens del design system (colors, typography, spacing, keyframes)
  pages/
    index.astro             # única página; renderiza las secciones en orden
legacy/                     # plantilla antigua (solo referencia, no tocar)
.env                        # datos privados — NO commitear / NOT committed
.env.example                # plantilla documentada de claves / documented key template
```

## Redes sociales / Social links

- Fuente de verdad: `.env` (ver `config/social.ts`). Nunca hardcodear URLs en componentes.
  Source of truth: `.env` (see `config/social.ts`). Never hardcode URLs in components.
- `config/social.ts` filtra claves vacías: solo se renderizan las redes con URL definida. Actualmente solo **LinkedIn** está activa (las demás vacías a propósito).
  `config/social.ts` filters empty keys: only networks with a defined URL render. Currently only **LinkedIn** is active (others intentionally empty).
- Keys del `.env`:

| Key | Descripción |
| --- | --- |
| `PUBLIC_SITE_TITLE` | Nombre del sitio / Site name |
| `PUBLIC_SITE_EMAIL` | Email de contacto / Contact email |
| `PUBLIC_SITE_LOCATION` | Ciudad/país / City & country |
| `PUBLIC_SOCIAL_INSTAGRAM` | URL de Instagram |
| `PUBLIC_SOCIAL_FACEBOOK` | URL de Facebook |
| `PUBLIC_SOCIAL_LINKEDIN` | URL de LinkedIn |
| `PUBLIC_SOCIAL_TWITTER` | URL de Twitter/X |
| `PUBLIC_SOCIAL_GITHUB` | URL de GitHub *(opcional)* |

## Convenciones / Conventions

- Documentación bilingüe (es + en) solo en docs; UI en español.
  Bilingual docs (es + en) only in docs; UI in Spanish.
- Prefijo `PUBLIC_` en todas las variables expuestas al cliente (requisito de Astro).
  `PUBLIC_` prefix on all client-exposed variables (Astro requirement).
- Una sección = un componente en `components/sections/`.
  One section = one component under `components/sections/`.
- Sin comentarios en el código salvo que se pidan explícitamente.
  No comments in code unless explicitly requested.
- Datos estáticos (proyectos, habilidades) en archivos de configuración bajo `src/config/`, no en los componentes.
  Static data (projects, skills) in config files under `src/config/`, not in components.
- Premium: simplicity. No añadir dependencias o librerías sin necesidad.
  Prefer simplicity. Don't add dependencies or libraries without need.

## Entorno / Environment

- Node 18+ / 20+ (el proyecto actual exige `>=22.12.0` por Astro 7 / project requires `>=22.12.0`)
- `npm` como package manager.
- No subir `.env` ni `node_modules/`. Never commit `.env` or `node_modules/`.

## Flujo final / Final flow

```
.env → config/social.ts y config/site.ts → componentes (ui/SocialLinks, sections/*)
index.astro → Layout.astro → secciones en orden (Hero → About → Services → Skills → Ai → Portfolio → Contact)
Navegación por anclas (#about, #portfolio…) con scroll suave; scrollspy y reveal vía JS vanilla en Layout.
Build: npm run build → dist/ (estático, sin JS por defecto salvo islands Vue).
```