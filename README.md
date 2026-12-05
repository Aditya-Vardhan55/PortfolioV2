# Aditya Vardhan — Portfolio

A one-page portfolio for AI/ML engineering and freelance work. Dark editorial layout, a
wireframe 3D hero, and every piece of content in a single data file so copy changes never
require touching components.

**Stack:** Vite 8 · React 19 · Tailwind CSS v4 (CSS-first config) · React Three Fiber 9 +
drei 10 · Framer Motion · lucide-react · oxlint.

---

## Requirements

- **Node.js 20.19+ or 22.12+** (`node -v`) — required by Vite 8.
- **npm 10+** (ships with Node).

No other global tooling. No environment variables, no API keys, no backend.

---

## Run it locally

From the project folder (`C:\Aditya\Portfolio\PortfolioV2`):

```bash
npm install     # first time only — installs from package-lock.json
npm run dev     # start the dev server
```

Then open the URL Vite prints:

```
http://localhost:5173/
```

Use `localhost`, **not** `127.0.0.1` — on this machine Vite binds to the IPv6 loopback, so
`127.0.0.1:5173` will refuse the connection.

Hot reload is on: save any file in `src/` and the page updates instantly.

Stop the server with `Ctrl + C` in that terminal.

---

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload on `localhost:5173` |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serves the built `dist/` on `localhost:4173` — check the real build here |
| `npm run lint` | oxlint over `src/` (config in `.oxlintrc.json`) |

A production check is always the same two steps:

```bash
npm run build
npm run preview
```

`build` exits 0 with one expected warning: the Three.js chunk is over 500 kB. That is the
3D scene, not a bug — code splitting it is parked in `TODO.md`.

---

## Project structure

```
index.html                  Fonts, meta/OG tags, theme colour, no-JS fallback
src/main.jsx                React entry point
src/App.jsx                 Every section + nav, motion toggle, scroll progress
src/styles.css              Design tokens, all layout and section styles, breakpoints
src/components/HeroScene.jsx  R3F hero: distorted icosahedron, particles, stars
src/data/profile.js         ← ALL CONTENT: profile, stats, experience, projects, skills
public/assets/img/          Portrait
public/assets/cv/           Resume PDF (see TODO.md)
public/assets/img/projects/ Project thumbnails (see TODO.md)
TODO.md                     Placeholders and content that still needs real data
```

Sections, in order: Hero → About → Experience → Projects → Skills → Contact → Footer.

---

## Editing content

Almost everything a visitor reads lives in **`src/data/profile.js`**. No JSX editing needed.

| Want to change | Edit |
| --- | --- |
| Name, tagline, availability line, contact links | `profile` |
| Hero paragraph, about headline and body | `profile.lede`, `profile.aboutHeadline`, `profile.aboutBody` |
| The four headline numbers | `stats` |
| Jobs, internships, hackathons | `experience` |
| Project cards (`link` and `image` may be `null`) | `projects` |
| Skill groups and their items | `skills` |
| Degree, college, dates | `education` |

Section headings, subtitles and the contact copy are in `src/App.jsx` (search for
`SectionHead`).

Point a project at a real URL by setting `link: 'https://…'`; leave `image: null` for a
text-only card, or drop a file into `public/assets/img/projects/` and set
`image: '/assets/img/projects/whatever.png'`.

---

## Design tokens

Colours, fonts, spacing and breakpoints are defined once at the top of `src/styles.css`
(Tailwind v4 reads config from CSS, so there is no `tailwind.config.js`):

- `--bg #0a0a0b`, `--surface`, `--line`, `--accent #b8f02a`
- Bebas Neue (display), DM Sans (body), JetBrains Mono (labels)
- Breakpoints at 1080 / 940 / 620 px
- A full `prefers-reduced-motion` fallback; the on-page **Motion on/off** toggle persists in
  `localStorage` under `aditya-motion`

---

## Troubleshooting

**`127.0.0.1:5173` refuses to connect.** Use `http://localhost:5173/` (Vite binds IPv6).
If another process already holds the port, Vite prints the next free one — use that URL.

**The 3D hero looks empty or blank.** The canvas only starts rendering while the tab is
visible and has a size. If the tab was opened in the background, click back into it or
resize the window once. With reduced motion on, the scene renders static by design.

**Fonts look like a fallback.** The Google Fonts request needs a network connection; offline
it falls back to system sans and mono.

**Lint warns about files in `node_modules`.** Confirm `.oxlintrc.json` is present at the
project root — it excludes `node_modules/**` and `dist/**`.

**Resume button downloads a 404.** `public/assets/cv/Aditya_Vardhan_Resume.pdf` has not
been added yet; the button is already wired to that path.

---

## Known placeholders

See `TODO.md` for the full list: portrait, resume PDF, project thumbnails, project links,
and the certificate. Each is a data edit, not a code change.

---

## Not included on purpose

No analytics, no backend, no contact-form service, no tests. Contact is a plain `mailto:`.
