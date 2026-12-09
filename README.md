# Aditya Vardhan — Portfolio

A pannable canvas portfolio for AI/ML freelance work. Frames, sticky notes and handwritten
notes sit on a 2400×1500 world you can drag around, zoom, or fly through with a guided tour.
The same items stack into a plain List view for phones and keyboards.

**Stack:** Vite 8 · React 19 · oxlint. Fonts are Bricolage Grotesque (variable `wght`/`wdth`),
Caveat and DM Mono, loaded from Google Fonts in `index.html`. No runtime dependencies beyond
React — no 3D, no animation library.

---

## Requirements

- **Node.js 20.19+ or 22.12+** (`node -v`) — required by Vite 8.
- **npm 10+** (ships with Node).

No environment variables, no API keys, no backend.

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

Hot reload is on: save any file in `src/` and the page updates instantly. Stop the server
with `Ctrl + C` in that terminal.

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

---

## Canvas controls

| Action | How |
| --- | --- |
| Pan | Drag the dotted background, scroll, or use the arrow keys with the stage focused |
| Zoom | `Ctrl` + wheel (0.3×–1.4×, around the cursor), or the −/+ buttons |
| Fit | Show the whole world |
| Tour | Flies frame to frame every ~4.3s; any interaction pauses it |
| Move a frame or sticky | Drag it — it comes to the front |
| Hire me | Flies to the contact block |
| List view | Stacks everything in one column; the default under 800px wide |
| Motion | Toggles animation, persisted in `localStorage` under `aditya-motion` |

Everything also respects `prefers-reduced-motion: reduce`: the camera jumps instead of
tweening, the diagram and chat freeze, and the name stops drifting.

---

## Project structure

```
index.html                     Fonts, meta/OG tags, no-JS fallback
src/main.jsx                   React entry point
src/App.jsx                    Renders the canvas
src/styles.css                 Design tokens, canvas/frame/list layout, breakpoints
src/components/Canvas.jsx      Camera, pointer handling, tour, list/motion state
src/components/Frame.jsx       Frame shell: tab, visual, copy, tags, link slot
src/components/                Sticky, Note, KineticName, JarvisDiagram, ForecastChart,
                               QuestionSticky, ChatLoop, Minimap, Toolbar, Who, ContactBlock
src/data/profile.js            ← ALL CONTENT: profile, frames, stickies, notes, questions, chat
public/assets/img/             Portrait
public/assets/cv/              Resume PDF (see TODO.md)
TODO.md                        Placeholders and content that still needs real data
```

---

## Editing content

Everything a visitor reads lives in **`src/data/profile.js`**; no JSX editing needed.

| Want to change | Edit |
| --- | --- |
| Name, availability line, email, links | `profile` |
| Hero sentence and tags | `canvas.hero` |
| Frame position, tab, copy, tags | `canvas.frames` (each item's `left`, `top`, `width`) |
| The "Who" frame (portrait + three lines) | `canvas.who` |
| "What I build" stickies | `canvas.build` |
| Contact block copy | `canvas.cta` |
| Handwritten notes | `canvas.notes` |
| Sample interview questions / chat | `questions`, `chatScript` |
| Degree, college, dates | `education` |

Every frame has a dashed "Add: …" placeholder. Set `link: 'https://…'` to show a real link
button instead, or `image: '/assets/img/projects/whatever.png'` to show a screenshot.

---

## Design tokens

Defined once at the top of `src/styles.css`:

- `--cv #f3f3f8`, `--ink #111114`, `--cobalt #2b3cff`, `--tomato #ff4d36`, `--lemon #ffe14d`,
  `--mint #3de0b0`, `--lilac #b9a6ff`, `--pink #ff8fc8`
- Bricolage Grotesque (display), Caveat (hand-written notes), DM Mono (labels)
- List view switches at 800px; the top-bar pill hides under 560px

---

## Troubleshooting

**`127.0.0.1:5173` refuses to connect.** Use `http://localhost:5173/` (Vite binds IPv6).
If another process holds the port, Vite prints the next free one — use that URL.

**Fonts look like a fallback.** The Google Fonts request needs a network connection; offline
it falls back to system sans and mono, and the kinetic name stops changing weight.

**The tour does nothing in a background tab.** Browsers pause `requestAnimationFrame` and
timers in hidden tabs; click back into the tab.

**Lint warns about files in `node_modules`.** Confirm `.oxlintrc.json` is present at the
project root — it excludes `node_modules/**` and `dist/**`.

---

## Not included on purpose

No analytics, no backend, no contact form, no router, no tests. Contact is a copyable email
address (with a clipboard fallback that selects the text).
