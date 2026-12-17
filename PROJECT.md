# INNOVIX 2K26 — Project Guide

A single-page-per-route event website for **INNOVIX 2K26**, a one-day technical fest
on **28 December 2026**. It ships seven static routes, a Three.js "multiverse" hero,
a 3D gallery corridor, flip-card event arenas, and a full responsive layout.

- **Local project:** `C:\Users\Rithwik\Desktop\⭐\Innovix-2k26`
- **Framework:** Next.js 16.4.6 (App Router, Turbopack), React 19, TypeScript strict
- **Styling:** Tailwind CSS v4 + a large hand-authored stylesheet (`src/app/innovix.css`)
- **3D:** Three.js 0.187 with DRACO-compressed GLB models
- **Node:** >= 24

---

## 1. What is actually built

| Route       | File                                  | What it shows                                                                  |
| ----------- | ------------------------------------- | ------------------------------------------------------------------------------ |
| `/`         | `src/app/(innovix)/page.tsx`          | Intro overlay → hero with 3D scene, particle wordmark, countdown, register CTA |
| `/about`    | `src/app/(innovix)/about/page.tsx`    | Hero, stats, story, institution block, vision/mission pillars, closing CTA     |
| `/events`   | `src/app/(innovix)/events/page.tsx`   | Desktop 3D flip-card arena stage + mobile event-card grid                      |
| `/gallery`  | `src/app/(innovix)/gallery/page.tsx`  | Scroll-driven 3D corridor of 22 club images with WebGL fallback                 |
| `/team`     | `src/app/(innovix)/team/page.tsx`     | Poster team sections rendered as framed member cards                           |
| `/sponsors` | `src/app/(innovix)/sponsors/page.tsx` | "Coming Soon" sponsor panel with marquee strip                                 |
| `/contact`  | `src/app/(innovix)/contact/page.tsx`  | Parchment banner, contact form, embedded map, address and contacts             |

All seven are statically prerendered at build time. There are no API routes,
server actions, or database calls.

### Shared chrome

`src/app/(innovix)/layout.tsx` wraps every route in `SiteChrome`:

- fixed top header with wordmark, EVENTS / TEAM / ABOUT nav, REGISTER button
- left icon rail + right social rail (desktop)
- bottom icon dock (mobile)
- fullscreen toggle, film-grain overlay

---

## 2. Where everything lives

```text
Innovix-2k26/
├─ src/
│  ├─ app/
│  │  ├─ (innovix)/                 # route group — all seven pages
│  │  │  ├─ layout.tsx              # SiteChrome wrapper
│  │  │  ├─ page.tsx                # /
│  │  │  ├─ about/page.tsx
│  │  │  ├─ events/page.tsx
│  │  │  ├─ gallery/page.tsx
│  │  │  ├─ team/page.tsx
│  │  │  ├─ sponsors/page.tsx
│  │  │  └─ contact/page.tsx
│  │  ├─ globals.css                # Tailwind + imports innovix.css
│  │  ├─ innovix.css                # ALL site styling (≈4,500 lines, inx- prefix)
│  │  └─ layout.tsx                 # <html>, metadata, favicon
│  ├─ components/sites/innovix/     # every visual component
│  └─ lib/
│     └─ innovix-content.ts         # SINGLE SOURCE OF TRUTH for content
├─ public/sites/innovix/            # all fonts, images, models, videos, draco
├─ docs/
│  ├─ design-references/innovix/    # 14 reference screenshots
│  └─ research/rename-audit.md      # audit of the identifier rename
├─ PROJECT.md                       # this file
└─ package.json
```

### Component map

| Component | Role |
|---|---|
| `site-chrome.tsx` | Header, rails, mobile dock, fullscreen, grain |
| `wordmark.tsx` | Reusable INNOVIX wordmark |
| `intro.tsx` | Session-once intro overlay (3s auto-dismiss, Skip/Enter) |
| `home-hero.tsx` | Hero layout, 3D hint, countdown, CTA |
| `particle-logo.tsx` | Canvas particle assembly of the wordmark |
| `multiverse-scene.tsx` | Three.js scene: starfield, 8 rotating GLB "frames" |
| `countdown.tsx` | Live countdown to `SITE.targetDate` |
| `events-stage.tsx` | Desktop 3D arena flip cards |
| `event-card.tsx` | Mobile event cards |
| `gallery-corridor.tsx` | Scroll-driven 3D image corridor + poster fallback |
| `member-frame.tsx` | Decorative animated frame for team cards |
| `contact-form.tsx` | Contact form UI |
| `page-shell.tsx` | Shared page background |
| `reveal.tsx` | IntersectionObserver reveal animation |
| `icons.tsx` | All inline SVG icons |

---

## 3. Editing content (start here)

Almost every word on the site comes from **`src/lib/innovix-content.ts`**.
Edit that file; the pages consume it.

### `SITE` — event identity

| Field | Current value |
|---|---|
| `name`, `shortName` | `INNOVIX 2026`, `INNOVIX` |
| `edition`, `festLine` | `2K26`, `INNOVIX 2K26` |
| `department` | `Department of Computer Science & Engineering` |
| `club` | `HackerRank Club CSE, GNIT` |
| `dates` / `time` | `28th December 2026` / `9:30 AM – 4:00 PM` (fest data; unchanged) |
| `targetDate` | `2026-12-28T09:30:00+05:30` (drives countdown) |
| `college` / `collegeShort` | `Guru Nanak Institute of Technology` / `GNIT` |
| `email`, `phone`, `website` | `hackerrank.csegnit@gniindia.org`; existing phone and institute website retained |
| `address`, `coords` | Verified club address; existing coordinates retained |
| `mapEmbed`, `mapLink` | Existing GNIT map URLs (unchanged) |
| `instagram` | `https://instagram.com/hackerrank.cse` |

### Other exported content

| Export | Purpose |
|---|---|
| `EVENTS` | 4 events: Code Debugging, Quiz, Paper Presentation, Art & Craft — title, category, logo, code, premise, innovation |
| `TEAM` | Seven club-leadership sections: Coordinator, Faculty Coordinators, Executive Committee, Secretaries, Technical & Event Heads, Media & Design, and Documentation & Student Coordinators |
| `CONTACTS` | Contact cards shown on `/contact` |
| `REGISTER_FORMS` | Per-event Google Form URLs — **all empty right now** |
| `NAV` | Primary nav, register CTA, left rail, right rail |
| `GALLERY_IMAGE_COUNT` | `22` images in the corridor |
| `GALLERY_COUNT` | `22` (legacy constant; kept consistent with the image count) |

### Data status

- [x] Institute name and short name (`SITE.college`, `SITE.collegeShort`)
- [x] Club identity, contact email, and address (`SITE.club`, `SITE.email`, `SITE.address`)
- [x] Club leadership roster and available portraits; S. Vishwasree intentionally uses the monogram fallback
- [x] Club gallery: 22 local images; the original 36-image INNOVIX gallery is preserved in `assets/gallery-innovix/`
- [ ] `SITE.phone`, website, coordinates, and map URLs remain unchanged; no verified club-level phone was available
- [ ] Four Google Form URLs in `REGISTER_FORMS` (INNOVIX event data; unchanged)
- [ ] Sponsor logos/content on `/sponsors`

---

## 4. Visual system

- **Stylesheet:** `src/app/innovix.css` — imported by `globals.css`.
- **Class/variable prefix:** `inx-` and `--inx-*` (e.g. `inx-hero`, `--inx-gold`).
- **Theme:** dark base (`#0a0a0a`) with gold, teal, parchment, and grain textures.
- **Fonts (self-hosted in `public/sites/innovix/fonts`):**
  - Redaction (serif display)
  - Bebas Neue (display)
  - Michroma (`font4.woff2`, mono accent)
  - Outfit (`font6.woff2`, body)
  - Montserrat Black Italic (logo accents)
- **Layout primitives:** `.inx-wrap`, `.inx-page`, `.inx-page__inner`, `.inx-section`,
  `.inx-btn`, `.inx-eyebrow`, `.inx-h2`, `.inx-closing`.
- **Motion:** `.inx-reveal`, intro overlay, particle logo, 3D scenes.

To restyle, edit `innovix.css`. Page markup is intentionally thin and leans on these classes.

---

## 5. 3D and motion systems

### Home multiverse (`multiverse-scene.tsx`)

- Loaded with `next/dynamic({ ssr: false })`.
- Starfield + eight DRACO-compressed GLB models arranged around a central figure:
  neural network, motorwagen, vintage car, robotic arm, spaceship, flying machine,
  paddle boat, human brain.
- Pointer movement rotates/parallaxes the ring.
- **Quality tiers:** `low` under 861px, `high` above.
  - Device pixel ratio capped at 1.5 (low) / 2 (high).
  - Lower star point size on low tier.
- **Performance:**
  - one shared `DRACOLoader`/worker pool for all stages
  - `IntersectionObserver` + `visibilitychange` pause rendering off-screen
  - explicit disposal of geometries, textures, and materials on unmount
  - graceful fallback div if the scene cannot load

### Gallery corridor (`gallery-corridor.tsx`)

- 110 frames map 22 club images from `assets/gallery/g_new1..22.webp`, evenly spaced around a closed oval tunnel.
- The camera loops automatically; scroll, drag, and arrow keys adjust its position.
- Frames alternate sides with a diagonal stagger; reduced-motion and no-WebGL users get the poster fallback.

### Events stage (`events-stage.tsx`)

- Desktop-only stacked "arena" cards that flip between front (concept) and back
  (innovation), with holographic floor, barcode, turbine SVGs, and event logo.
- Mobile uses `event-card.tsx` instead.

### Intro + particles

- `intro.tsx` shows once per browser session (`sessionStorage` key `innovix-intro-seen`).
- `particle-logo.tsx` assembles the wordmark from drifting gold particles; respects
  `prefers-reduced-motion`.

---

## 6. Asset inventory

`public/sites/innovix/` currently contains **100 files (26.40 MB)**, including the
original INNOVIX gallery and the club data-pass assets.

| Folder | Files | Size | Contents |
|---|---:|---:|---|
| `assets/` | 66 | 3.63 MB | backgrounds, parchment banner, four event logos, 22 club gallery images, 36 preserved INNOVIX gallery images, HackerRank Club mark |
| `models/` | 8 | 20.54 MB | 8 GLB models |
| `draco/` | 4 | 1.07 MB | decoder JS/WASM + wrapper (used by DRACOLoader) |
| `fonts/` | 8 | 0.34 MB | self-hosted font files |
| `members/club/` | 12 | 0.79 MB | club leadership portraits wired to `TEAM` |
| Site root | 2 | 0.03 MB | favicons |

---

## 7. Images and performance

- `next/image` is used on `/about`, `/team`, `/contact`, and in `event-card`,
  `events-stage`, `gallery-corridor`.
- Above-the-fold images use `preload`; the rest use `loading="lazy"`.
- SVG event logos and the club mark use `unoptimized` intentionally.
- The home 3D scene is client-only and lazy-loaded, so the hero still paints first.
- Reduced-motion users get static/intro-skipped experiences.

---

## 8. Commands

```bash
npm run dev        # local dev server
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run check      # lint + typecheck + build
```

On this Windows machine use `npm.cmd` in PowerShell if script execution policy
blocks `npm.ps1`.

---

## 9. Deployment

The app is a standard static Next.js build and is Vercel-ready:

1. Push the repository to GitHub.
2. Import it in Vercel.
3. Framework preset: **Next.js**; no environment variables required.
4. Build command `npm run build`, output handled automatically.

---

## 10. Naming, provenance, and audit

- Every application identifier uses the `innovix` namespace:
  `src/components/sites/innovix`, `public/sites/innovix`, `src/app/(innovix)`,
  `src/app/innovix.css`, `src/lib/innovix-content.ts`.
- CSS uses `inx-` / `--inx-*`.
- `docs/research/rename-audit.md` records the rename audit and still contains the
  original search terms by design. If the repository must contain **zero**
  historical identifiers, move that file outside the repo.
- The original source-site research capture, a stale ESLint report, and a corrupt
  font download were moved to
  `C:\Users\Rithwik\Desktop\⭐\_private-provenance\` and are no longer in the project.

---

## 11. Current git state

- Branch: `master`
- Latest local commit: `74ce1a0` — *feat: ship INNOVIX 2K26 site and remove source-site traces*
- `origin` was pointed at `https://github.com/jammula-rithwik/innovix-2k26.git`,
  but that remote currently returns **404**, so the commit exists locally only.
  Re-create the repository and push before sharing the link.

---

## 12. Quick reference — "where do I change…?"

| I want to change… | Edit this |
|---|---|
| Fest name, dates, venue, contact, map | `src/lib/innovix-content.ts` → `SITE` |
| Event titles, descriptions, logos | `src/lib/innovix-content.ts` → `EVENTS` |
| Registration form links | `src/lib/innovix-content.ts` → `REGISTER_FORMS` |
| Team members | `src/lib/innovix-content.ts` → `TEAM` |
| Contact cards | `src/lib/innovix-content.ts` → `CONTACTS` |
| Navigation / rails | `src/lib/innovix-content.ts` → `NAV` |
| Page copy and sections | `src/app/(innovix)/<route>/page.tsx` |
| Global metadata / favicon | `src/app/layout.tsx` |
| Colors, fonts, spacing, animations | `src/app/innovix.css` |
| 3D hero models and camera | `src/components/sites/innovix/multiverse-scene.tsx` |
| Gallery images and corridor | `src/components/sites/innovix/gallery-corridor.tsx` + `assets/gallery/` |
| Team/event/contact component markup | `src/components/sites/innovix/*.tsx` |
