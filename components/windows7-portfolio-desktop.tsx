"use client";

import { useEffect, useMemo, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { resume } from "@/data/resume";
import { Windows7Taskbar } from "@/components/windows7-taskbar";

type WindowId = "about" | "experience" | "projects" | "skills" | "education" | "resume" | "contact";
type SessionPhase = "login" | "booting" | "desktop";
type WindowState = {
  open: boolean;
  minimized: boolean;
  x: number;
  y: number;
  width: number;
  z: number;
};

const desktopIcons: { id: WindowId; label: string; blurb: string; iconPath: string }[] = [
  { id: "about", label: "About Me", blurb: "Profile and quick bio", iconPath: "/win7_icons/100.ico" },
  { id: "experience", label: "Experience", blurb: "Work timeline", iconPath: "/win7_icons/38.ico" },
  { id: "projects", label: "Projects", blurb: "Selected builds", iconPath: "/win7_icons/43.ico" },
  { id: "skills", label: "Skills", blurb: "Tool stack", iconPath: "/win7_icons/1031.ico" },
  { id: "education", label: "Education", blurb: "Academics and coursework", iconPath: "/win7_icons/117.ico" },
  { id: "resume", label: "Resume.pdf", blurb: "Preview and download", iconPath: "/win7_icons/17.ico" },
  { id: "contact", label: "Contact", blurb: "Reach me fast", iconPath: "/win7_icons/48.ico" }
];

const windowMeta: Record<WindowId, { title: string; width: number; x: number; y: number }> = {
  about: { title: "About Anthony", width: 520, x: 180, y: 70 },
  experience: { title: "Experience Explorer", width: 660, x: 220, y: 90 },
  projects: { title: "Project Lab", width: 620, x: 260, y: 110 },
  skills: { title: "Tech Stack", width: 520, x: 300, y: 130 },
  education: { title: "Education", width: 520, x: 280, y: 100 },
  resume: { title: "Anthony_Chung_Resume_2026.pdf", width: 740, x: 150, y: 60 },
  contact: { title: "Contact Card", width: 480, x: 330, y: 140 }
};

function makeInitialWindows(): Record<WindowId, WindowState> {
  return (Object.keys(windowMeta) as WindowId[]).reduce((acc, id) => {
    acc[id] = {
      open: id === "about",
      minimized: false,
      width: windowMeta[id].width,
      x: windowMeta[id].x,
      y: windowMeta[id].y,
      z: id === "about" ? 10 : 1
    };
    return acc;
  }, {} as Record<WindowId, WindowState>);
}

export function Windows7PortfolioDesktop() {
  const [windows, setWindows] = useState<Record<WindowId, WindowState>>(makeInitialWindows);
  const [startOpen, setStartOpen] = useState(false);
  const [phase, setPhase] = useState<SessionPhase>("login");
  const [dragging, setDragging] = useState<{
    id: WindowId;
    pointerStartX: number;
    pointerStartY: number;
    windowStartX: number;
    windowStartY: number;
  } | null>(null);
  const [clock, setClock] = useState(new Date());

  const openWindow = (id: WindowId) => {
    const z = Date.now();
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: true, minimized: false, z }
    }));
    setStartOpen(false);
  };

  const closeWindow = (id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: false, minimized: false }
    }));
  };

  const minimizeWindow = (id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], minimized: true }
    }));
  };

  const focusWindow = (id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: true, minimized: false, z: Date.now() }
    }));
  };

  const handleTaskbarClick = (id: WindowId) => {
    if (!windows[id].open) {
      openWindow(id);
      return;
    }
    if (windows[id].minimized) {
      focusWindow(id);
      return;
    }
    minimizeWindow(id);
  };

  const bootMessage = useMemo(() => `Welcome back, ${resume.name.split(" ")[0]}.`, []);
  const openIds = (Object.keys(windows) as WindowId[]).filter((id) => windows[id].open);

  useEffect(() => {
    if (phase !== "booting") {
      return;
    }
    const timer = window.setTimeout(() => setPhase("desktop"), 1400);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!dragging) {
      return;
    }
    const onMove = (event: PointerEvent) => {
      if (window.innerWidth < 900) {
        return;
      }
      setWindows((prev) => {
        const maxX = Math.max(window.innerWidth - prev[dragging.id].width - 30, 8);
        const pointerDeltaX = event.clientX - dragging.pointerStartX;
        const pointerDeltaY = event.clientY - dragging.pointerStartY;
        const nextX = Math.min(Math.max(dragging.windowStartX + pointerDeltaX, 8), maxX);
        const nextY = Math.max(dragging.windowStartY + pointerDeltaY, 10);
        return {
          ...prev,
          [dragging.id]: { ...prev[dragging.id], x: nextX, y: nextY }
        };
      });
    };
    const onEnd = () => setDragging(null);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onEnd);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onEnd);
    };
  }, [dragging]);

  const beginDrag = (id: WindowId, event: ReactPointerEvent<HTMLDivElement>) => {
    if (window.innerWidth < 900) {
      return;
    }
    const current = windows[id];
    setDragging({
      id,
      pointerStartX: event.clientX,
      pointerStartY: event.clientY,
      windowStartX: current.x,
      windowStartY: current.y
    });
    focusWindow(id);
  };

  const beginSession = () => {
    setStartOpen(false);
    setPhase("booting");
  };

  return (
    <main className="desktop-root">
      <div className="desktop-wallpaper" />
      <div className="desktop-glow desktop-glow-left" />
      <div className="desktop-glow desktop-glow-right" />

      {phase === "login" && (
        <div className="login-overlay">
          <div className="login-screen-bg" />
          <article className="login-card">
            <img className="login-watermark" src="/icons/wm-back.svg" alt="" aria-hidden />
            <div className="login-avatar-stack">
              <img className="login-avatar-frame" src="/win7pfp-border.png" alt="" aria-hidden />
              <img className="login-avatar-image" src="/win7accountpfp/user.bmp" alt={`${resume.name} account avatar`} />
            </div>
            <p className="login-title">{resume.name}</p>
            <p className="login-subtitle">Portfolio Workstation</p>
            <button type="button" className="login-enter-btn" onClick={beginSession}>
              Log on
            </button>
          </article>
        </div>
      )}

      {phase === "booting" && (
        <div className="boot-overlay">
          <div className="boot-panel window active">
            <div className="title-bar">
              <div className="title-bar-text">Starting Portfolio OS</div>
            </div>
            <div className="window-body boot-body">
              <p>{bootMessage}</p>
              <div className="boot-progress">
                <span />
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="desktop-icons">
        {desktopIcons.map((icon) => (
          <button
            key={icon.id}
            className="desktop-icon"
            onDoubleClick={() => openWindow(icon.id)}
            onClick={() => focusWindow(icon.id)}
            type="button"
          >
            <img src={icon.iconPath} alt="" aria-hidden className="desktop-icon-image" />
            <span className="desktop-icon-label">{icon.label}</span>
            <span className="desktop-icon-blurb">{icon.blurb}</span>
          </button>
        ))}
      </section>

      <section className="window-layer">
        {(Object.keys(windows) as WindowId[]).map((id) => {
          const state = windows[id];
          if (!state.open || state.minimized) {
            return null;
          }
          return (
            <article
              key={id}
              className="window glass active window-frame"
              style={{ left: state.x, top: state.y, width: state.width, zIndex: state.z }}
              onMouseDown={() => focusWindow(id)}
            >
              <div className="title-bar" onPointerDown={(event) => beginDrag(id, event)}>
                <div className="title-bar-text">{windowMeta[id].title}</div>
                <div className="title-bar-controls" onPointerDown={(event) => event.stopPropagation()}>
                  <button
                    type="button"
                    aria-label="Minimize"
                    onClick={(event) => {
                      event.stopPropagation();
                      minimizeWindow(id);
                    }}
                  />
                  <button
                    type="button"
                    aria-label="Close"
                    onClick={(event) => {
                      event.stopPropagation();
                      closeWindow(id);
                    }}
                  />
                </div>
              </div>
              <div className="window-body portfolio-window-body">{renderWindowBody(id, openWindow)}</div>
            </article>
          );
        })}
      </section>

      <Windows7Taskbar
        startOpen={startOpen}
        onToggleStart={() => setStartOpen((prev) => !prev)}
        onCloseStart={() => setStartOpen(false)}
        startItems={desktopIcons}
        onStartItemClick={(id) => openWindow(id as WindowId)}
        taskButtons={openIds.map((id) => ({ id, label: windowMeta[id].title }))}
        onTaskButtonClick={(id) => handleTaskbarClick(id as WindowId)}
        clock={clock}
        profileName={resume.name}
        profileRole="Computer Science Student"
      />
    </main>
  );
}

function renderWindowBody(id: WindowId, openWindow: (id: WindowId) => void) {
  switch (id) {
    case "about":
      return (
        <div className="window-content flow-list">
          <h2>{resume.name}</h2>
          <p>{resume.tagline}</p>
          <p>
            Based in {resume.location}. I care about product quality, performance, and building for real user behavior.
            This wireframe mirrors a Windows 7 desktop so visitors can explore your story like they are browsing a PC.
          </p>
          <div className="chip-row">
            <button type="button" onClick={() => openWindow("experience")}>
              Open Experience
            </button>
            <button type="button" onClick={() => openWindow("projects")}>
              Open Projects
            </button>
            <button type="button" onClick={() => openWindow("contact")}>
              Open Contact
            </button>
          </div>
        </div>
      );
    case "experience":
      return (
        <div className="window-content flow-list">
          {resume.experience.map((item) => (
            <article key={`${item.org}-${item.role}`} className="card">
              <h3>{item.role}</h3>
              <p className="muted">
                {item.org} | {item.location} | {item.dates}
              </p>
              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      );
    case "projects":
      return (
        <div className="window-content flow-list">
          {resume.projects.map((project) => (
            <article key={project.name} className="card">
              <h3>{project.name}</h3>
              <p className="muted">
                {project.stack} | {project.dates}
              </p>
              {project.highlight && <p className="accent-line">{project.highlight}</p>}
              <ul>
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      );
    case "skills":
      return (
        <div className="window-content flow-list">
          <SkillBlock label="Languages" values={resume.skills.languages} />
          <SkillBlock label="Frontend" values={resume.skills.frontend} />
          <SkillBlock label="Backend and Cloud" values={resume.skills.backendCloud} />
          <SkillBlock label="Testing and Tools" values={resume.skills.testingTools} />
        </div>
      );
    case "education":
      return (
        <div className="window-content flow-list">
          <article className="card">
            <h3>{resume.education.school}</h3>
            <p>{resume.education.degree}</p>
            <p className="muted">
              {resume.education.graduation} | GPA {resume.education.gpa}
            </p>
            <p className="accent-line">Relevant Coursework</p>
            <div className="tag-grid">
              {resume.education.coursework.map((course) => (
                <span key={course} className="tag">
                  {course}
                </span>
              ))}
            </div>
          </article>
          <article className="card">
            <h3>Honors</h3>
            <ul>
              {resume.additional.honors.map((honor) => (
                <li key={honor}>{honor}</li>
              ))}
            </ul>
          </article>
        </div>
      );
    case "resume":
      return (
        <div className="window-content flow-list resume-window">
          <p>
            Embedded resume preview. Use this as your source of truth while you refine copy and add project links.
          </p>
          <a href="/Anthony_Chung_Resume_2026.pdf" download className="download-link">
            Download Resume PDF
          </a>
          <iframe src="/Anthony_Chung_Resume_2026.pdf#view=fitH" title="Anthony Chung Resume" />
        </div>
      );
    case "contact":
      return (
        <div className="window-content flow-list">
          <article className="card">
            <h3>Reach Out</h3>
            <p>
              Email: <a href={`mailto:${resume.email}`}>{resume.email}</a>
            </p>
            <p>
              Phone: <a href={`tel:${resume.phoneHref}`}>{resume.phone}</a>
            </p>
            <p>
              LinkedIn:{" "}
              <a href={resume.linkedin} target="_blank" rel="noreferrer">
                {resume.linkedin}
              </a>
            </p>
            <p>
              GitHub:{" "}
              <a href={resume.github} target="_blank" rel="noreferrer">
                {resume.github}
              </a>
            </p>
          </article>
          <article className="card">
            <h3>Interests</h3>
            <div className="tag-grid">
              {resume.additional.interests.map((interest) => (
                <span key={interest} className="tag">
                  {interest}
                </span>
              ))}
            </div>
          </article>
        </div>
      );
    default:
      return null;
  }
}

function SkillBlock({ label, values }: { label: string; values: string[] }) {
  return (
    <article className="card">
      <h3>{label}</h3>
      <div className="tag-grid">
        {values.map((value) => (
          <span key={value} className="tag">
            {value}
          </span>
        ))}
      </div>
    </article>
  );
}
