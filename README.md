# Eric| — Personal Portfolio Website & PDF

Portfolio for **Eric** — *Computer Science Education | Aspiring Software Developer*
University of Rwanda, College of Education, Rukara Campus.

- Responsive React website (Vite) with a dark charcoal hero, gold geometric portrait frame,
  diagonal section edges, white highlights band and cream editorial sections.
- Matching 7-page A4 PDF portfolio (`public/eric-portfolio.pdf`), downloadable from the site.

## Quick start

Requirements: **Node.js 18+** (20 or 22 recommended) and, for regenerating the PDF, **Google Chrome**.

```bash
npm install        # install dependencies
npm run dev        # local dev server → http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build locally
npm run pdf        # regenerate public/eric-portfolio.pdf from the same content
```

After editing content, run `npm run pdf` **then** `npm run build` so the downloadable PDF matches the site.
If Chrome is installed somewhere unusual: `CHROME_PATH="/path/to/chrome" npm run pdf`.

## Editing content — one file

Everything (text, skills, projects, statuses, links) lives in **`src/data/portfolio.js`**.
Both the website and the PDF read from it.

| To change | Edit |
|---|---|
| LinkedIn / GitHub / phone / website | `socials` — fill `value` and `href`. Empty items show as “Coming soon” on the site (not clickable) and are left out of the PDF. |
| A project’s status | `status`: `completed`, `prototype`, `proposed` or `ongoing` |
| Project GitHub / live demo | `github` / `demo` — buttons only appear when a URL is set |
| Site URL for SEO | `profile.site`, plus `og:image` / canonical in `index.html` once you have a domain |

## Project structure

```
portfolio/
├── public/
│   ├── images/
│   │   ├── eric-profile.jpg      # original headshot (optimised, 800px)
│   │   ├── eric-cutout.webp      # background-removed portrait for the hero (+ .png fallback)
│   │   └── og-image.jpg          # social share preview
│   ├── eric-portfolio.pdf        # generated A4 portfolio
│   ├── favicon.svg / favicon.ico / apple-touch-icon.png
│   └── robots.txt
├── scripts/build-pdf.mjs         # PDF generator (headless Chrome)
├── pdf/portfolio.html            # generated PDF source (for inspection)
├── src/
│   ├── data/portfolio.js         # ← all content
│   ├── components/               # Navbar, Footer, Icon, ProjectModal, StatusBadge…
│   ├── sections/                 # Hero, Highlights, About, Education, Skills, Projects,
│   │                             # Experience, Values, Vision, Contact
│   ├── assets/mockups/           # project illustrations (SVG)
│   ├── styles/global.css         # design system + all styles
│   ├── config.js                 # PDF path, image helper
│   ├── App.jsx
│   └── main.jsx
├── index.html                    # SEO meta, Open Graph, JSON-LD
├── vite.config.js
└── package.json
```

## Features

Responsive navigation with mobile menu · smooth scrolling with active-section highlight ·
light/dark theme (remembers choice, follows system by default) · project detail dialogs ·
PDF download · working `mailto:` link and copy-email button · subtle scroll-reveal animations
(disabled for users who prefer reduced motion) · accessible contrast, focus styles, skip link ·
self-hosted Poppins font · WebP images · SEO metadata, Open Graph, JSON-LD.

## Design system

| Token | Value |
|---|---|
| Charcoal | `#202020` |
| Deep navy | `#101827` |
| Warm gold | `#E9B64F` (gold text on white uses `#9A6C10` for AA contrast) |
| Cream | `#FFF5E3` |
| Light gray | `#F5F5F5` |
| Secondary text | `#777777` |
| Font | Poppins 400–800 |

## Deploying

The build uses relative paths, so `dist/` works on any static host:

- **Netlify / Vercel:** build command `npm run build`, output directory `dist`.
- **GitHub Pages:** an included Actions workflow builds and deploys `main` to Pages. In the repository settings, set Pages' build and deployment source to **GitHub Actions**.
- **Any web host / cPanel:** upload the contents of `dist/`.
