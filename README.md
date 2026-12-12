# MacFolio — jsz1.me

Jakob Szarkowicz's portfolio as a macOS-style desktop in the browser,
with an iOS-style home screen on phones. Live at https://jsz1.me —
photography lives at https://szark.org.

## What it is

- **Desktop (≥ 640 px):** menu bar with live clock, featured project
  folders on the desktop, a magnifying dock, and draggable windows
  (Finder, Writing & Links, Gallery, Contact, Skills, Resume) with
  working close / minimize / maximize controls.
- **Phone (< 640 px):** an iOS-style home screen — status bar, a
  profile widget, app icons and a dock — opening full-screen sheets
  for About, Projects, Photos, Writing, Skills, Resume and Contact.
  Same content, custom interface; no "use a bigger screen" dead end.

## Content

All content is data-driven from `src/constants/index.js` (profile,
curated projects, skills, resume entries, gallery, links). Desktop
windows and the mobile interface render from the same structures.
Private repositories are never linked; where only a live demo is
public, the demo is the link.

## Stack

React 19 + Vite, Tailwind CSS v4, GSAP (Draggable + dock
magnification), Zustand for window/Finder state, react-pdf for the
resume PDF.

## Develop

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Notes

- The resume PDF is `public/files/resume.pdf`; replace that file to
  update the downloadable CV (the on-screen summary comes from
  `resumeEntries` in the constants file).
- Deployment is configured outside this repo (no deploy config is
  committed); merging to `main` is the production step.
