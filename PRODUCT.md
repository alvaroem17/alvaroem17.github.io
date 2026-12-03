# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, hiring managers and tech leads evaluating Álvaro Estévez as a candidate for a full-stack developer role. They arrive from LinkedIn, a job application or a CV link, usually scanning several candidates in a row, often on mobile. Their job: decide in under a minute whether he is worth an interview, then find how to contact him.

## Product Purpose

Personal portfolio of Álvaro Estévez Muñoz, full-stack developer based in Las Palmas de Gran Canaria. It exists to get him interviews for full-stack developer positions. Success means a recruiter understands his profile, trusts his experience and contacts him (email or LinkedIn).

## Positioning

A full-stack developer who can also teach: he was a full-stack bootcamp instructor and mentor to hundreds of students at Reboot Academy, so he explains, documents and onboards well. He comes from systems administration (CFGS Administración de Sistemas en Red), so his profile covers infrastructure (Linux, Docker, networks) and not only application code.

## Operating Context

- Single-page site, sections in order: Hero → About → Services → Skills → Ai → Portfolio → Contact.
- Visitors compare it against other candidates' portfolios and LinkedIn profiles.
- Contact paths: email (`PUBLIC_SITE_EMAIL`) and LinkedIn (only active social network).

## Capabilities and Constraints

- Astro static site with Vue islands, no SSR; deployed as static files.
- UI copy in Spanish.
- Site data (title, email, location) and social URLs come from `.env` via `src/config/site.ts` and `src/config/social.ts`; never hardcode them.
- Static content (projects, services, skills) lives in `src/config/`.
- The contact form currently posts to `#` and has no backend: it does not send anything. Open decision.
- Keep dependencies minimal.

## Brand Commitments

- Name: Álvaro Estévez (full name Álvaro Estévez Muñoz).
- Role line: "Desarrollador Full-Stack".

## Evidence on Hand

- Real CV content: experience at Reboot Academy (Developer · Teacher, Dec 2023 – Dec 2024) and Agencia Canteras (WinDev intern, Jul 2022 – May 2023); education (Reboot Academy bootcamp 2023, CFGS at IES Siete Palmas 2020–2022). See `src/components/sections/About.astro`.
- Projects, services and skill levels in `src/config/`.
- Pending from the user: a profile photo, and screenshots or repository/demo links for some projects. Until they arrive, projects have no URL (`'#'`) and no image; do not fabricate them. Chosen treatment: a project without a URL simply shows no link.
- No testimonials, client logos, metrics or press exist. Do not invent them.

## Product Principles

1. Scannable in under a minute: role, experience and contact must be obvious without scrolling hunts.
2. Show, don't claim: real roles, dates and projects over adjectives.
3. Teaching and systems background are the differentiators; surface them, don't bury them.
4. Contact is always one step away.

## Accessibility & Inclusion

Respect `prefers-reduced-motion`; readable on mobile; keyboard-accessible navigation and form.
