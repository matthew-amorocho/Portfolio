# Portfolio Site — Matthew Amorocho

A static HTML/CSS/JS portfolio site, built for GitHub Pages. No build step, no dependencies —
open `index.html` directly, or serve the folder with any static file server.

## Structure

```
.
├── index.html                     # Homepage: hero, about, projects, experience, skills, contact
├── assets/
│   ├── css/main.css               # Shared design system (used by every page)
│   ├── js/main.js                 # Mobile nav toggle + scrollspy (shared)
│   └── Matthew_Amorocho_Resume.pdf
└── projects/
    ├── flappy-bird/                # Multi-page project writeup (6 pages)
    │   ├── index.html              # Overview + demo video
    │   ├── high-level-design.html  # Math background (kinematics, rotation, DDS)
    │   ├── hardware.html
    │   ├── software.html
    │   ├── results.html
    │   ├── conclusions.html
    │   ├── appendix.html           # Permissions, code link, work distribution, references
    │   └── img/                    # Project-specific images
    └── space-shooter/               # Single-page long-form writeup
        ├── index.html
        └── img/
```

## Deploying to GitHub Pages

1. Push this entire folder to a GitHub repository (either as the repo root, or into a `/docs` folder).
2. In the repo's **Settings → Pages**, set the source to the branch/folder you used
   (e.g. `main` branch, `/ (root)` — or `/docs` if you nested it there).
3. GitHub will publish at `https://<username>.github.io/<repo-name>/`.
4. Because every internal link in this site is a **relative path** (e.g. `projects/flappy-bird/index.html`,
   `../../index.html`), it will work correctly whether it's hosted at a root domain or a
   `/<repo-name>/` subpath — no path rewriting needed.

## Adding a new project

To add another project card to the homepage (e.g. once the Guitar Effects Pedal writeup is ready):

1. Create a new folder under `projects/`, e.g. `projects/guitar-pedal/`.
2. Copy the `site-header` / `doc-hero` / `doc-layout` / `site-footer` markup from an existing
   project page (`projects/flappy-bird/index.html` is a good single-page template; use the
   6-page structure if the writeup is long enough to need subpages).
3. Link `../../assets/css/main.css` and `../../assets/js/main.js` — the whole design system
   (buttons, tags, callouts, image galleries, doc TOC, tables, etc.) is documented via class
   names directly in `assets/css/main.css`, organized into numbered sections.
4. Add a new `<article class="project-card">` block to the `#projects` section of the
   homepage (`index.html`), following the existing two cards as a template.

## Design system notes

- **Typography:** Manrope (headings), Inter (body), IBM Plex Mono (labels, code, nav).
- **Palette:** dark graphite background (`--bg`), warm copper accent (`--accent`), with a
  cool steel-blue secondary (`--blue`) — defined as CSS custom properties in
  `assets/css/main.css` so the whole palette can be retuned from one place.
- **No JS frameworks.** Interactivity (mobile nav, scrollspy, disclosure panels) uses plain
  DOM APIs and native `<details>` elements — nothing to build or bundle.
- The FPGA Space Shooter page keeps its own original page-specific CSS (it was already a
  strong, fully custom design) but has been **retinted** to the same color/type tokens as the
  rest of the site, so it reads as part of one cohesive portfolio rather than a bolted-on page.
