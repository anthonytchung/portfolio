# Anthony Chung's Windows 7 Portfolio

An interactive portfolio presented as a faithful Windows 7 desktop. The default view opens Anthony's user folder in Windows Explorer so recruiters can scan a concise profile immediately, while every résumé section remains available as a desktop shortcut, Start menu entry, and native-style window.

## Stack

- Next.js App Router (TypeScript)
- React
- [7.css](https://khang-nd.github.io/7.css/) for Windows-style UI components

## Features

- Windows 7 desktop, wallpaper, Aero window chrome, Start menu, taskbar, system tray, and live clock
- Recruiter-first Explorer view with a native preview pane
- Draggable, resizable, minimizable, maximizable, and taskbar-managed windows
- Explorer-style Experience and Projects folders
- Notepad, Control Panel, Windows Contacts, and PDF viewer presentations
- Responsive single-window behavior on small screens
- Optional restart and logon sequence
- Embedded résumé preview and direct PDF download

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Main files

- `app/layout.tsx`: Root layout and 7.css import
- `app/page.tsx`: Home route entry
- `components/windows7-portfolio-desktop.tsx`: Desktop shell, Explorer views, window state, and portfolio programs
- `components/windows7-taskbar.tsx`: Start menu, taskbar buttons, tray, and restart controls
- `data/resume.ts`: Resume-backed content source
- `app/globals.css`: Windows 7 fidelity, responsive behavior, and application layouts
- `public/Anthony_Chung_Resume_2026.pdf`: Resume asset used in the Resume window

Windows is a trademark of Microsoft Corporation. This independent portfolio is not affiliated with or endorsed by Microsoft.
