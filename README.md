<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-v2-dark.svg"><img src="assets/readme/hero-v2-light.svg" width="100%" alt="MacFolio — a macOS desktop in the browser, live at jsz1.me"></picture>

<p align="center"><sub><a href="https://jsz1.me">JSZ1.ME</a> &nbsp;·&nbsp; <a href="https://szark.org">SZARK.ORG</a> &nbsp;·&nbsp; <a href="https://orcid.org/0009-0005-4690-8860">ORCID</a> &nbsp;·&nbsp; <a href="mailto:contact@szark.org">CONTACT@SZARK.ORG</a></sub></p>

Jakob Szarkowicz's portfolio as a macOS-style desktop in the browser,
with an iOS-style home screen on phones. Live at
[jsz1.me](https://jsz1.me); his photography lives separately at
[szark.org](https://szark.org).

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-v2-dark.svg"><img src="assets/readme/divider-v2-light.svg" width="100%" alt=""></picture>

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/header-what-it-is-v2-dark.svg"><img src="assets/readme/header-what-it-is-v2-light.svg" width="100%" alt="01 — What it is"></picture>

## 01 · What it is

| | |
| --- | --- |
| **Desktop (≥ 640 px)** | Menu bar with live clock, featured project folders on the desktop, a magnifying dock, and draggable windows (Finder, Writing & Links, Gallery, Contact, Skills, Resume) with working close / minimize / maximize controls. |
| **Phone (< 640 px)** | An iOS-style home screen — status bar, a profile widget, app icons and a dock — opening full-screen sheets for About, Projects, Photos, Writing, Skills, Resume and Contact. Same content, custom interface; no "use a bigger screen" dead end. |

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/header-content-stack-v2-dark.svg"><img src="assets/readme/header-content-stack-v2-light.svg" width="100%" alt="02 — Content and stack"></picture>

## 02 · Content & stack

All content is data-driven from `src/constants/index.js` (profile,
curated projects, skills, resume entries, gallery, links). Desktop
windows and the mobile interface render from the same structures.
Private repositories are never linked; where only a live demo is
public, the demo is the link.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/chips-v2-dark.svg"><img src="assets/readme/chips-v2-light.svg" width="100%" alt="Stack: React 19, Vite, Tailwind CSS v4, GSAP, Zustand, react-pdf"></picture>

- React 19 + [Vite](https://vite.dev/)
- Tailwind CSS v4
- GSAP (Draggable + dock magnification)
- Zustand for window/Finder state
- react-pdf for the resume PDF

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/header-develop-v2-dark.svg"><img src="assets/readme/header-develop-v2-light.svg" width="100%" alt="03 — Develop"></picture>

## 03 · Develop

```bash
git clone https://github.com/Sharkofwitch/MacFolio.git
cd MacFolio
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run lint`.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/header-notes-documentation-v2-dark.svg"><img src="assets/readme/header-notes-documentation-v2-light.svg" width="100%" alt="04 — Notes and documentation"></picture>

## 04 · Notes & documentation

- **Resume PDF** — `public/files/resume.pdf`; replace that file to
  update the downloadable CV (the on-screen summary comes from
  `resumeEntries` in the constants file).
- **Deployment** — configured outside this repo (no deploy config is
  committed); merging to `main` is the production step.

- [ARCHITECTURE.md](ARCHITECTURE.md) — how the desktop/window system fits together
- [COMPONENTS.md](COMPONENTS.md) — component reference
- [CONTRIBUTING.md](CONTRIBUTING.md) — contribution guidelines

**Links** — [jsz1.me](https://jsz1.me) · ORCID
[0009-0005-4690-8860](https://orcid.org/0009-0005-4690-8860) ·
[contact@szark.org](mailto:contact@szark.org)

**License** — see [LICENSE.md](LICENSE.md).

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/footer-v2-dark.svg"><img src="assets/readme/footer-v2-light.svg" width="100%" alt="MacFolio — jsz1.me"></picture>
