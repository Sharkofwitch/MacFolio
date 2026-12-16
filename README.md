# MacFolio — jsz1.me

Jakob Szarkowicz's portfolio as a macOS-style desktop in the browser,
with an iOS-style home screen on phones. Live at
[jsz1.me](https://jsz1.me); his photography lives separately at
[szark.org](https://szark.org).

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

## Tech stack

- React 19 + [Vite](https://vite.dev/)
- Tailwind CSS v4
- GSAP (Draggable + dock magnification)
- Zustand for window/Finder state
- react-pdf for the resume PDF

## Develop

```bash
git clone https://github.com/Sharkofwitch/MacFolio.git
cd MacFolio
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run lint`.

## Notes

- The resume PDF is `public/files/resume.pdf`; replace that file to
  update the downloadable CV (the on-screen summary comes from
  `resumeEntries` in the constants file).
- Deployment is configured outside this repo (no deploy config is
  committed); merging to `main` is the production step.

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) — how the desktop/window system fits together
- [COMPONENTS.md](COMPONENTS.md) — component reference
- [CONTRIBUTING.md](CONTRIBUTING.md) — contribution guidelines

## Links

- Website: [jsz1.me](https://jsz1.me)
- ORCID: [0009-0005-4690-8860](https://orcid.org/0009-0005-4690-8860)
- Contact: [contact@szark.org](mailto:contact@szark.org)

## License

See [LICENSE.md](LICENSE.md).
