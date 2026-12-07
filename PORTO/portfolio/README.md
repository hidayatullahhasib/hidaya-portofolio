# Hidaya Hasib — Personal Portfolio

Personal portfolio website for **Muhammad Alif Hidayatullah Hasib**, Information Systems student at Institut Teknologi PLN.
Dark editorial design with a burnt-orange accent, built with plain HTML, CSS and JavaScript. There is no build step and nothing to install.

## Structure

```
portfolio/
├── index.html                 Single-page site (all sections)
├── 404.html                   Styled "page not found" page (used by Netlify)
├── css/style.css              Design system, layout, responsive rules
├── js/script.js               Interactions + case-study content (PROJECTS array)
├── assets/
│   ├── images/
│   │   ├── portrait/          Cut-out portrait (monochrome + colour for the hover spotlight)
│   │   ├── projects/          Screenshots, photos and diagrams (portfolio PDF and project documentation)
│   │   ├── journey/           Education and programme photos (portfolio PDF, IGP group photo)
│   │   ├── certificates/      Certificate previews: card thumbnails and full-size images for the viewer
│   │   ├── backgrounds/       Jakarta skyline (cropped from the portrait photo), orange duotone
│   │   └── og-image.jpg       Social preview image (1200 × 630)
│   ├── icons/                 Favicon (SVG + PNG), app icons
│   ├── fonts/                 Space Grotesk + Inter (self-hosted woff2)
│   └── documents/             CV_Muhammad_Alif_Hidayatullah_Hasib.pdf and certificates/ (original certificate PDFs)
├── netlify.toml               Netlify publish settings and headers
├── site.webmanifest
└── robots.txt
```

## Preview locally

Serve the folder instead of double-clicking `index.html`. Browsers block web fonts on `file://` pages, so the typography would fall back to system fonts.

```bash
cd portfolio
python3 -m http.server 8080
# then open http://localhost:8080
```

## Deploy to Netlify

**Drag and drop (fastest):** go to <https://app.netlify.com/drop> and drop the `portfolio` folder.

**From Git:** push this folder to a repository, choose *Add new site → Import an existing project* in Netlify, leave the build command empty and set the publish directory to the folder that contains `index.html` (`netlify.toml` already sets `publish = "."`).

### After the first deploy

Social previews (WhatsApp, LinkedIn, X) need absolute URLs. Once you know the site address, for example `https://hidayahasib.netlify.app`:

1. In `index.html`, change `assets/images/og-image.jpg` in the `og:image` and `twitter:image` tags to `https://hidayahasib.netlify.app/assets/images/og-image.jpg`.
2. Add `<link rel="canonical" href="https://hidayahasib.netlify.app/">` inside `<head>`.

## Editing content

| What | Where |
| --- | --- |
| Hero, about, journey, toolkit, certifications, contact text | `index.html` (each section is marked with a comment banner) |
| Project cards | `index.html`, the `#projects` section |
| Case-study detail views | `js/script.js`, the `PROJECTS` array (one object per project). Gallery images go in `images` as `{ src, thumb, w, h, alt, caption }`; `thumb` is optional (a 320 × 240 WebP keeps long galleries light) |
| Project video and article links | Card: the `project__link` in that project's card in `index.html`. Case study: `links` in its `PROJECTS` entry (`{ label, href, icon }`) |
| Contact and social links | `index.html`, the `#contact` list, plus `sameAs` in the JSON-LD block in `<head>` |
| Colours, fonts, spacing | `css/style.css`, section 02 *Design tokens* |
| CV | Replace `assets/documents/CV_Muhammad_Alif_Hidayatullah_Hasib.pdf` (keep the file name, or update the links) |
| Certificates | Cards: `index.html`, the `#certifications` block. Viewer details (dates, numbers, verify links): `js/script.js`, the `CERTS` array. Files: `assets/documents/certificates/` (PDF) and `assets/images/certificates/` (WebP) |

### Suara Warga live link

The portfolio mockup shows `https://suarawarga.site.je`. It did not respond when checked on 6 December 2026, so no button is shown. When the site is online, open `js/script.js`, find the `suara-warga` project and set:

```js
links: [{ label: 'Visit live site', href: 'https://suarawarga.site.je' }],
```

A "Visit live site" button will then appear in that case study. To show it on the project card too, add a `project__link` like the one in the SEHATI card.

## Features

- Sticky header that hides on scroll down, active-section highlighting and a full-screen mobile menu
- Hero with a cut-out monochrome portrait: hovering it reveals the colour photo under a spotlight
- Working project filters (All, UI/UX Design, Web Development, Data & AI, IoT, Research) with view transitions where supported
- Certificate cards with previews: each opens a viewer with the full certificate, its details, the original PDF and a verification link where the certificate gives one
- Case-study dialog for every project: objective, process, tools, features, outcomes and image gallery. Supports previous/next, arrow keys, Esc and deep links such as `#case-sehati`
- YouTube videos (Smart Kitchen, SEHATI) and the ResearchGate article (AI Copyright Ethics) are linked from the project cards and case studies
- Scroll-reveal animations, count-up highlights, live Jakarta time, copy-to-clipboard email, back-to-top progress ring
- Pause button for looping animations; `prefers-reduced-motion` is respected throughout
- Semantic HTML, skip link, keyboard-accessible controls, visible focus states, alt text on all images

## Credits

- Typefaces: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) and [Inter](https://fonts.google.com/specimen/Inter), both under the SIL Open Font License
- Icons and HH monogram: custom inline SVG
- Photography, screenshots and diagrams: supplied by Muhammad Alif Hidayatullah Hasib (portfolio PDF, project documentation and personal photos)

© 2026 Muhammad Alif Hidayatullah Hasib.
