# Rename Audit — TECHNE X → INNOVIX

- **Date:** 2026-12-12
- **Repository root:** `C:\Users\Rithwik\Desktop\⭐\ai-website-cloner-template`
- **Scope:** all files except `node_modules/`, `.next/`, `.git/`
- **Search terms (case-insensitive):** `technex`, `technix`, `svpcet`, `nagpur`, `gnit`, `guru nanak`, `technexsvpcet`

Commands used:

```text
rg -c -i --hidden --glob '!node_modules/**' --glob '!.next/**' --glob '!.git/**' --glob '!package-lock.json' \
  'technex|technix|svpcet|nagpur|gnit|guru nanak' .

Get-ChildItem -Recurse -Force |
  Where-Object { $_.FullName -notmatch '\\node_modules\\|\\.next\\|\\.git\\' -and $_.Name -match 'technex|technix|svpcet' }
```

---

## 1. Path / filename matches

```text
docs\design-references\technex
docs\research\technex
public\sites\technex
public\sites\technex\assets\technex26_chrome_logo.webp
public\sites\technex\assets\bg\TECHNEX_intro_15s_FINAL_0001-0360.webm
public\sites\technex\assets\events\acm-svpcet.webp
public\sites\technex\assets\events\csi-svpcet.webp
scripts\fetch-technex-assets.mjs
src\app\(technex)
src\app\technex.css
src\components\sites\technex
src\lib\technex-content.ts
```

---

## 2. Content matches — live application files

| File | Matching lines |
|---|---:|
| `src/app/(technex)/about/page.tsx` | 19 |
| `src/app/(technex)/contact/page.tsx` | 9 |
| `src/app/(technex)/events/page.tsx` | 6 |
| `src/app/(technex)/gallery/page.tsx` | 1 |
| `src/app/(technex)/layout.tsx` | 1 |
| `src/app/(technex)/page.tsx` | 2 |
| `src/app/(technex)/sponsors/page.tsx` | 6 |
| `src/app/(technex)/team/page.tsx` | 7 |
| `src/app/globals.css` | 1 |
| `src/app/layout.tsx` | 2 |
| `src/app/technex.css` | 13 |
| `src/components/sites/technex/contact-form.tsx` | 1 |
| `src/components/sites/technex/countdown.tsx` | 1 |
| `src/components/sites/technex/event-card.tsx` | 2 |
| `src/components/sites/technex/events-stage.tsx` | 3 |
| `src/components/sites/technex/gallery-corridor.tsx` | 3 |
| `src/components/sites/technex/home-hero.tsx` | 5 |
| `src/components/sites/technex/intro.tsx` | 2 |
| `src/components/sites/technex/multiverse-scene.tsx` | 2 |
| `src/components/sites/technex/particle-logo.tsx` | 1 |
| `src/components/sites/technex/site-chrome.tsx` | 3 |
| `src/lib/technex-content.ts` | 13 |
| `scripts/fetch-technex-assets.mjs` | 8 |
| `public/sites/technex/assets/hackerrank-club.svg` | 2 |
| `public/sites/technex/fonts/Barge-Black.otf` | 2 |
| `eslint.json` | 1 (minified, 4.8 MB) |

Selected live lines:

```text
src/lib/technex-content.ts
  2  // Computer Science & Engineering and the HackerRank Club, GNIT.
  9    college: "Guru Nanak Institute of Technology (Autonomous)",
 10    collegeShort: "GNIT",
 12    club: "HackerRank Club – GNIT",
 19    email: "principal.gnit@gniindia.org",
 21    website: "https://gnithyd.ac.in/",
 24    address: "Guru Nanak Institute of Technology (Autonomous), Khanapur (V), ..."
 62    { label: "GNIT Hyderabad", href: SITE.website, icon: "globe" },
 88,101,114,127  logo: "/sites/technex/assets/events/event_logos/*.svg"
214    name: "HackerRank Club – GNIT",

src/app/layout.tsx
  7    description: "... HackerRank Club at Guru Nanak Institute of Technology (Autonomous), Hyderabad. ..."
  8    icons: { icon: "/sites/technex/favicon-innovix.svg" },

src/app/globals.css
  4  @import "./technex.css";

src/app/technex.css
  2    INNOVIX 2K26 — GNIT, Hyderabad
  9..65  url("/sites/technex/fonts/...")
1047,1393,1469  url("/sites/technex/assets/bg/...")

src/app/(technex)/team/page.tsx
 13  metadata: "... at Guru Nanak Institute of Technology (Autonomous)."
114  <p className="tn-eyebrow tn-eyebrow--center">INNOVIX 2K26 · GNIT</p>

src/app/(technex)/sponsors/page.tsx
 10  metadata: "... at Guru Nanak Institute of Technology. ..."
 35  "of INNOVIX at GNIT. Partnerships open shortly."
 46  {["INNOVIX 2K26", "HACKERRANK CLUB", "HYDERABAD", "28 DEC 2026", "GNIT"].map(...)}

src/app/(technex)/contact/page.tsx
 20  metadata: "... at Guru Nanak Institute of Technology (Autonomous), Hyderabad."
 62  <span ...>GNIT // CAMPUS ATLAS</span>
 66  title="Guru Nanak Institute of Technology Campus Map"

src/app/(technex)/about/page.tsx
 12  metadata: "... at Guru Nanak Institute of Technology (Autonomous), Hyderabad."
 51  "... teamwork at Guru Nanak"
 91  <span>Hosted by HackerRank Club – GNIT</span>
106  "Engineering at Guru Nanak Institute of Technology (Autonomous), Hyderabad. Curated by"
107  "the HackerRank Club – GNIT, ..."
166  <span className="tn-about-institution__mark">GNIT</span>
174  <h2 className="tn-h2">Welcome to GNIT.</h2>
176  "Guru Nanak Institute of Technology (Autonomous), Ibrahimpatnam, Hyderabad, was"
178  "... approved by AICTE, GNIT"
223  "2K26 at GNIT, Hyderabad."

src/app/(technex)/events/page.tsx
 12  metadata: "... on 28th December 2026 at GNIT, Hyderabad."

src/components/sites/technex/events-stage.tsx
215  src="/sites/technex/assets/hackerrank-club.svg"
216  alt="HackerRank Club – GNIT"

src/components/sites/technex/multiverse-scene.tsx
  9  const BASE = "/sites/technex";
839  src="/sites/technex/assets/bg/landing-teal.webp"

src/components/sites/technex/gallery-corridor.tsx
  7  import { GALLERY_IMAGE_COUNT } from "@/lib/technex-content";
 14  `/sites/technex/assets/gallery/g_new${index + 1}.webp`
454  src="/sites/technex/assets/gallery/g_new8.webp"

src/components/sites/technex/site-chrome.tsx
  7  import { NAV, SITE } from "@/lib/technex-content";
  8  import ... "@/components/sites/technex/icons";
  9  import ... "@/components/sites/technex/wordmark";

src/components/sites/technex/home-hero.tsx
  7..10  imports from "@/components/sites/technex/*" and "@/lib/technex-content"
 14  import("@/components/sites/technex/multiverse-scene")

src/app/(technex)/*.tsx
  imports from "@/components/sites/technex/*" and "@/lib/technex-content"

public/sites/technex/assets/hackerrank-club.svg
  1  aria-label="HackerRank Club – GNIT"
 43  CLUB – GNIT
```

---

## 3. Archived research bundle (moved out intact)

`docs/research/technex/` contains the original source-site capture:

| File | Matching lines |
|---|---:|
| `asset-map.json` | 149 |
| `chunks/1zmn4ox16dk72.js` | 4 |
| `chunks/2ynk1ups5kklp.js` | 38 |
| `chunks/3ao8bu9tolnpe.js` | 31 |
| `chunks/3sx268repfp6g.css` | 1 |
| `pages/about.html` | 2 |
| `pages/about.txt` | 20 |
| `pages/contact.html` | 2 |
| `pages/contact.txt` | 3 |
| `pages/events.html` | 3 |
| `pages/events.txt` | 4 |
| `pages/gallery.html` | 2 |
| `pages/gallery.txt` | 3 |
| `pages/sponsors.html` | 2 |
| `pages/sponsors.txt` | 3 |
| `pages/team.html` | 23 |
| `pages/team.txt` | 23 |
| `pages/workshops.html` | 2 |
| `pages/workshops.txt` | 7 |
| `source.html` | 2 |

`rg` totals for the bundle: **696 matches / 324 matched lines / 20 files**.

---

## 4. Corrupt / stale artifacts found

| Artifact | Finding | Planned handling |
|---|---|---|
| `eslint.json` | 4.8 MB stale ESLint JSON report. Contains full source snapshots from the pre-rename site (TECHNEX, SVPCET, Nagpur, chatbot copy). Generated output, not source. | Move to provenance bundle. |
| `public/sites/technex/fonts/Barge-Black.otf` | 4.8 MB HTML 404 page saved under an `.otf` extension. Contains the original site’s TECHNEX/SVPCET/Nagpur metadata. It cannot render as a font; CSS already falls back. | Move to provenance bundle. |

Neither file can affect rendered output: the “font” is not a valid font, and `eslint.json` is not imported by the app.

---

## 5. Collision check before renaming

- `inx-` occurrences already in the repository: **0**
- `tn-` tokens in `technex.css`: **362** unique class/keyframe/inline tokens
- `--tn-` custom properties: **22** unique variables
- No existing `innovix` CSS prefix, component directory, or content module.

Safe to rename `tn-` → `inx-` (including `--tn-` → `--inx-`) and to move the source directories to `innovix`.

---

## 6. Planned replacements

- Directories: `technex` → `innovix` for components, route group, public assets, design references, content module, and stylesheet.
- Text: `TECHNEX` → `INNOVIX`, `Technex` → `INNOVIX`, `technex` → `innovix`.
- Source-site / institute strings: `SVPCET`, `Nagpur`, `GNIT`, `Guru Nanak` → explicit `TODO:` placeholders, with no invented contact details.
- Delete `scripts/fetch-technex-assets.mjs` (explicitly allowed).
- Move `docs/research/technex/` to `C:\Users\Rithwik\Desktop\⭐\_private-provenance\technex\`.
- Keep `LICENSE` unchanged and retain the template credit in `README.md`.
