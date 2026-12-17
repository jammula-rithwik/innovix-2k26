# Club Data Pass

## Sources

All club information and image sources were read from the read-only archive at
`C:\Users\Rithwik\Desktop\⭐\HR`:

- `README.md`
- `docs/02-about-gnit.md`
- `docs/03-about-club.md`
- `docs/04-leadership.md`
- `docs/05-members.md`
- `docs/07-gallery.md`
- `docs/09-contact.md`
- `data/club.json`
- `data/leadership.json`
- `data/members.csv`
- `data/gallery.json`
- `assets/team/`
- `assets/gallery/`

## Source-to-target mapping

| Archive source | Project target |
|---|---|
| `data/club.json` — club name, contact email, Instagram, address | `SITE.club`, `SITE.email`, `SITE.instagram`, `SITE.address` in `src/lib/innovix-content.ts` |
| `data/leadership.json` and `docs/04-leadership.md` | `TEAM` in `src/lib/innovix-content.ts` |
| `docs/09-contact.md` and leadership contact fields | `CONTACTS` in `src/lib/innovix-content.ts` |
| `docs/02-about-gnit.md` — GNIT founding, affiliation, campus, accreditation | Institution copy and badges in `src/app/(innovix)/about/page.tsx` |
| `data/club.json` and `docs/03-about-club.md` — vision and mission | Vision and mission copy in `src/app/(innovix)/about/page.tsx` |
| `data/gallery.json` — available gallery photos | `GALLERY_IMAGE_COUNT` and `GALLERY_COUNT` in `src/lib/innovix-content.ts`; gallery labels in `gallery-corridor.tsx` |
| `assets/team/<name>.jpg` | `public/sites/innovix/members/club/<name>.webp` (12 portrait conversions) |
| `assets/gallery/<source>.jpg` | `public/sites/innovix/assets/gallery/g_new1.webp` through `g_new22.webp` (22 conversions, ordered below) |
| Original committed `public/sites/innovix/assets/gallery/g_new1.webp` through `g_new36.webp` | Preserved at `public/sites/innovix/assets/gallery-innovix/` |

### Team portrait files

| Archive source | Project output |
|---|---|
| `assets/team/dr-b-santhosh-kumar.jpg` | `members/club/dr-b-santhosh-kumar.webp` |
| `assets/team/dr-b-ranjitha.jpg` | `members/club/dr-b-ranjitha.webp` |
| `assets/team/mr-k-vigneshwar.jpg` | `members/club/mr-k-vigneshwar.webp` |
| `assets/team/newton-adhikari.jpg` | `members/club/newton-adhikari.webp` |
| `assets/team/kishore-voodi.jpg` | `members/club/kishore-voodi.webp` |
| `assets/team/shreeirth-tapelkar.jpg` | `members/club/shreeirth-tapelkar.webp` |
| `assets/team/puspa-bhandari.jpg` | `members/club/puspa-bhandari.webp` |
| `assets/team/nitesh-kushwaha.jpg` | `members/club/nitesh-kushwaha.webp` |
| `assets/team/yepuri-neha.jpg` | `members/club/yepuri-neha.webp` |
| `assets/team/pranshu-choudhary.jpg` | `members/club/pranshu-choudhary.webp` |
| `assets/team/bishal-bista.jpg` | `members/club/bishal-bista.webp` |
| `assets/team/praveen-reddy.jpg` | `members/club/praveen-reddy.webp` |

All portraits are WebP, 640×860, quality 82. The 398-pixel-wide Newton Adhikari
source was not enlarged; it is centered with padding in the output frame.

### Gallery image order

| Output | Archive source |
|---|---|
| `g_new1.webp` | `01-opening-ceremony.jpg` |
| `g_new2.webp` | `02-registration-desk.jpg` |
| `g_new3.webp` | `03-inauguration.jpg` |
| `g_new4.webp` | `04-faculty-address.jpg` |
| `g_new5.webp` | `05-participant-gathering.jpg` |
| `g_new6.webp` | `06-coding-round.jpg` |
| `g_new7.webp` | `07-team-discussion.jpg` |
| `g_new8.webp` | `08-technical-session.jpg` |
| `g_new9.webp` | `09-workshop-activity.jpg` |
| `g_new10.webp` | `11-innovation-showcase.jpg` |
| `g_new11.webp` | `12-student-participation.jpg` |
| `g_new12.webp` | `13-project-presentation.jpg` |
| `g_new13.webp` | `14-expert-evaluation.jpg` |
| `g_new14.webp` | `15-networking-session.jpg` |
| `g_new15.webp` | `16-interactive-discussion.jpg` |
| `g_new16.webp` | `17-team-collaboration.jpg` |
| `g_new17.webp` | `18-event-highlights.jpg` |
| `g_new18.webp` | `19-final-round.jpg` |
| `g_new19.webp` | `20-award-ceremony.jpg` |
| `g_new20.webp` | `21-winners-celebration.jpg` |
| `g_new21.webp` | `22-group-photograph.jpg` |
| `g_new22.webp` | `23-closing-ceremony.jpg` |

Gallery images are WebP, at most 1400 pixels wide, quality 80, with aspect ratio
preserved.

## Values intentionally left unchanged

- `SITE.phone`, `SITE.website`, `SITE.coords`, `SITE.mapEmbed`, and `SITE.mapLink`.
  The archive did not establish a club-level phone number; existing site-level
  values were retained.
- INNOVIX identity, edition, event copy/categories/logos, dates, time, countdown,
  registration URLs, and page structure.
- `TOTAL_FRAMES = 110`. The gallery subsequently received a closed oval camera
  path, evenly spaced diagonal frames, and continuous auto-looping; scroll, drag,
  and arrow-key controls remain available.
- Existing member assets outside the new `members/club/` directory.
- No photo credit was added because the archive does not verify individual
  image credits.

## Source inconsistencies and unavailable files

- Member counts differ across the source site: 30+ in the hero, 250+ on About,
  100+ in Achievements, and 45 directory records. No count was added to the
  project.
- The site badge says EST. 2026 while the About Club copy says the club was
  founded in 2019. Neither was used as the institution founding date.
- The live source image `Team Members/viswa.JPG` returns HTTP 404. S. Vishwasree
  has no portrait path so the existing monogram fallback is used.
- Gallery image #10 (`Metastrom/IMG_2884.JPG`) returns HTTP 404 and is excluded;
  the remaining 22 gallery images are numbered consecutively in the project.
- The source publishes Kishore Voodi’s email as `23831a05k0@…` while the
  directory assigns roll number K2 to Voodi Kishore. Praveen Reddy’s published
  email uses H5 while the directory lists H6. The published leadership-card
  email values were copied as instructed.
- The Leadership page calls the faculty coordinator Dr. B Ranjitha; the Contact
  page uses Dr. Ranjitha Bandi. The roster follows the Leadership name.
- The hierarchy mentions a Treasurer, but the source names no person for that
  role; no treasurer was added.
