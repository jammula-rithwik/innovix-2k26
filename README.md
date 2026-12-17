# INNOVIX 2K26

The official website for **INNOVIX 2K26**, the one-day technical fest of the
Department of Computer Science & Engineering and the HackerRank Club CSE,
Guru Nanak Institute of Technology, Ibrahimpatnam, Hyderabad.

**29 December 2026 · 09:10 – 16:00 · GNIT Campus**

Live site: **https://jammula-rithwik.github.io/innovix-2k26/**

---

## Pages

| Route | What it is |
|---|---|
| `/` | Festival overview, countdown, programme and registration CTA |
| `/events/` | The registration page — four events, each with its own Google Form |
| `/contact/` | Contact form, campus map, address and coordinator contacts |

## Stack

- Next.js 16 (App Router, static export) · React 19 · TypeScript strict
- Tailwind CSS v4 plus a hand-authored stylesheet (`src/app/innovix.css`)
- Editorial design system: paper, ink and a single green spot colour; mobile-first
- Deployed as a static site to GitHub Pages

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # lint + typecheck + production build
```

Node 24 or newer is required (`.nvmrc`).

## Content

All copy, events and contact details live in
[`src/lib/innovix-content.ts`](src/lib/innovix-content.ts). Registration links
are the `REGISTER_FORMS` map in the same file.

## Registration forms

The four published Google Forms below open in a new tab from the Register
links on `/events`.

| Event | Form |
|---|---|
| Code Debugging | https://docs.google.com/forms/d/e/1FAIpQLSe075jwrRnkfdvS6B7nr3FIl0mcT9FuOztwFyPHToP9OWqzPw/viewform |
| Quiz | https://docs.google.com/forms/d/e/1FAIpQLSfTkvQQv6zv6JtTe6zDM-Xfpsv8NWMQGsYKBq3i_dISdj-uYQ/viewform |
| Paper Presentation | https://docs.google.com/forms/d/e/1FAIpQLSf-tD7nm_NM8GJxCVZn39hrjZ33CxSOd8yjfTraP8s7TGMxdw/viewform |
| Art & Craft | https://docs.google.com/forms/d/e/1FAIpQLSfQ6vm-Li3SDyakd5sjurup-kLPGcBgeMc0IjNJmGGo3DtBlA/viewform?usp=header |

Form ids, edit URLs and the linked response spreadsheets are recorded in
[`scripts/google-forms/form-links.json`](scripts/google-forms/form-links.json).
The scripts and their limits are documented in
[`scripts/google-forms/README.md`](scripts/google-forms/README.md).

## Deployment

Pushes to `master` trigger [`.github/workflows/pages.yml`](.github/workflows/pages.yml),
which builds a static export and publishes it to GitHub Pages.

The build runs with `GITHUB_PAGES=true` and `NEXT_PUBLIC_BASE_PATH=/innovix-2k26`,
so root-relative assets are served from the repository sub-path. Keep those
values in sync if the repository is ever renamed.

## Project structure

```
src/app/(innovix)/      Home, events, team, contact routes
src/app/innovix.css     Design system and page styles
src/components/sites/   Hero, countdown, header/footer and form components
src/lib/innovix-content.ts  All site content and form links
public/sites/innovix/   Fonts, event emblems and team photos
scripts/google-forms/   Google Forms constructor and links
```
