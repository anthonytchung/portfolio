# Windows 7 Portfolio Wireframe (Next.js + 7.css)

This repo now contains a first-pass portfolio wireframe built as a Windows 7 desktop experience.

## Stack

- Next.js App Router (TypeScript)
- React
- [7.css](https://khang-nd.github.io/7.css/) for Windows-style UI components

## Features implemented

- Desktop icon launcher (double click to open windows)
- Start menu with quick links
- Taskbar buttons and live clock
- Draggable windows on desktop (mobile falls back to stacked panels)
- Resume data windows: About, Experience, Projects, Skills, Education, Contact
- Embedded PDF resume preview and download
- Boot overlay animation for first load

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Bun (preferred)

```bash
bun install
bun run dev
```

### npm

```bash
npm install
npm run dev
```

## Main files to learn from

- `app/layout.tsx`: Root layout and 7.css import
- `app/page.tsx`: Home route entry
- `components/windows7-portfolio-desktop.tsx`: Interactive desktop shell
- `data/resume.ts`: Resume-backed content source
- `app/globals.css`: Visual theme, motion, and responsive behavior
- `public/Anthony_Chung_Resume_2026.pdf`: Resume asset used in the Resume window

## Next ideas

- Add route-based deep links (`/windows/about`, `/windows/projects`) using query params or dynamic segments
- Add a fake file explorer with project screenshots
- Add a contact form with API route (`app/api/contact/route.ts`)
- Replace placeholder icon glyphs with custom Windows-style SVG icons
