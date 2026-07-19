"use client";

/* eslint-disable @next/next/no-img-element -- Windows .ico assets need native browser rendering. */

import { useEffect, useState } from "react";
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from "react";
import { resume } from "@/data/resume";
import { Windows7Taskbar } from "@/components/windows7-taskbar";

type WindowId = "explorer" | "about" | "experience" | "projects" | "skills" | "education" | "resume" | "contact";
type SessionPhase = "booting" | "login" | "desktop";

type WindowState = {
  open: boolean;
  minimized: boolean;
  maximized: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
  z: number;
};

type PointerOperation = {
  id: WindowId;
  pointerStartX: number;
  pointerStartY: number;
  windowStartX: number;
  windowStartY: number;
  windowStartWidth: number;
  windowStartHeight: number;
  mode: "drag" | "resize";
};

const windowMeta: Record<WindowId, { title: string; width: number; height: number; x: number; y: number; iconPath: string }> = {
  explorer: { title: "Anthony Chung", width: 900, height: 610, x: 118, y: 46, iconPath: "/win7_icons/123.ico" },
  about: { title: "About Anthony - Notepad", width: 660, height: 470, x: 210, y: 84, iconPath: "/win7_icons/102.ico" },
  experience: { title: "Work Experience", width: 820, height: 555, x: 176, y: 66, iconPath: "/win7_icons/88.ico" },
  projects: { title: "Projects", width: 790, height: 540, x: 232, y: 88, iconPath: "/win7_icons/115.ico" },
  skills: { title: "Technical Skills", width: 700, height: 500, x: 276, y: 104, iconPath: "/win7_icons/68.ico" },
  education: { title: "Education", width: 700, height: 500, x: 250, y: 82, iconPath: "/win7_icons/77.ico" },
  resume: { title: "Anthony_Chung_Resume_2026.pdf", width: 920, height: 650, x: 138, y: 38, iconPath: "/win7_icons/90.ico" },
  contact: { title: "Anthony Chung - Windows Contacts", width: 650, height: 470, x: 318, y: 120, iconPath: "/win7_icons/164.ico" }
};

const desktopItems: { id: WindowId; label: string; iconPath: string }[] = [
  { id: "explorer", label: "Anthony Chung", iconPath: "/win7_icons/123.ico" },
  { id: "about", label: "About Anthony.txt", iconPath: "/win7_icons/102.ico" },
  { id: "experience", label: "Work Experience", iconPath: "/win7_icons/88.ico" },
  { id: "projects", label: "Projects", iconPath: "/win7_icons/115.ico" },
  { id: "skills", label: "Technical Skills", iconPath: "/win7_icons/68.ico" },
  { id: "education", label: "Education", iconPath: "/win7_icons/77.ico" },
  { id: "resume", label: "Resume.pdf", iconPath: "/win7_icons/90.ico" },
  { id: "contact", label: "Contact Anthony", iconPath: "/win7_icons/164.ico" }
];

const explorerFiles = desktopItems.filter((item) => item.id !== "explorer").map((item) => ({
  ...item,
  type: item.id === "resume" ? "Adobe Acrobat Document" : item.id === "about" ? "Text Document" : item.id === "contact" ? "Contact File" : "File folder",
  modified: item.id === "resume" ? "7/18/2026  10:15 AM" : "7/18/2026  9:42 AM"
}));

function makeInitialWindows(): Record<WindowId, WindowState> {
  return (Object.keys(windowMeta) as WindowId[]).reduce((acc, id) => {
    const meta = windowMeta[id];
    acc[id] = {
      open: id === "explorer",
      minimized: false,
      maximized: false,
      width: meta.width,
      height: meta.height,
      x: meta.x,
      y: meta.y,
      z: id === "explorer" ? 10 : 1
    };
    return acc;
  }, {} as Record<WindowId, WindowState>);
}

export function Windows7PortfolioDesktop() {
  const [windows, setWindows] = useState<Record<WindowId, WindowState>>(makeInitialWindows);
  const [startOpen, setStartOpen] = useState(false);
  const [phase, setPhase] = useState<SessionPhase>("desktop");
  const [pointerOperation, setPointerOperation] = useState<PointerOperation | null>(null);
  const [clock, setClock] = useState<Date | null>(null);
  const [desktopSelection, setDesktopSelection] = useState<WindowId | null>(null);
  const [explorerSelection, setExplorerSelection] = useState<WindowId>("about");
  const [experienceSelection, setExperienceSelection] = useState(0);
  const [projectSelection, setProjectSelection] = useState(0);
  const [search, setSearch] = useState("");
  const [muted, setMuted] = useState(true);

  const visibleIds = (Object.keys(windows) as WindowId[]).filter((id) => windows[id].open && !windows[id].minimized);
  const openIds = (Object.keys(windows) as WindowId[]).filter((id) => windows[id].open);
  const activeWindowId = visibleIds.reduce<WindowId | null>((active, id) => {
    if (!active || windows[id].z > windows[active].z) return id;
    return active;
  }, null);

  const openWindow = (id: WindowId) => {
    const z = Date.now();
    setWindows((previous) => ({
      ...previous,
      [id]: { ...previous[id], open: true, minimized: false, z }
    }));
    setStartOpen(false);
  };

  const closeWindow = (id: WindowId) => {
    setWindows((previous) => ({ ...previous, [id]: { ...previous[id], open: false, minimized: false } }));
  };

  const minimizeWindow = (id: WindowId) => {
    setWindows((previous) => ({ ...previous, [id]: { ...previous[id], minimized: true } }));
  };

  const focusWindow = (id: WindowId) => {
    setWindows((previous) => {
      if (!previous[id].open) return previous;
      return { ...previous, [id]: { ...previous[id], minimized: false, z: Date.now() } };
    });
  };

  const toggleMaximize = (id: WindowId) => {
    setWindows((previous) => ({
      ...previous,
      [id]: { ...previous[id], maximized: !previous[id].maximized, minimized: false, z: Date.now() }
    }));
  };

  const handleTaskbarClick = (id: WindowId) => {
    const state = windows[id];
    if (!state.open || state.minimized) {
      openWindow(id);
    } else if (activeWindowId === id) {
      minimizeWindow(id);
    } else {
      focusWindow(id);
    }
  };

  const showDesktop = () => {
    setWindows((previous) =>
      (Object.keys(previous) as WindowId[]).reduce((next, id) => {
        next[id] = previous[id].open ? { ...previous[id], minimized: true } : previous[id];
        return next;
      }, {} as Record<WindowId, WindowState>)
    );
    setStartOpen(false);
  };

  useEffect(() => {
    setClock(new Date());
    const timer = window.setInterval(() => setClock(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (phase !== "booting") return;
    const timer = window.setTimeout(() => setPhase("login"), 1650);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (!pointerOperation) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (window.innerWidth < 800) return;
      setWindows((previous) => {
        const current = previous[pointerOperation.id];
        const deltaX = event.clientX - pointerOperation.pointerStartX;
        const deltaY = event.clientY - pointerOperation.pointerStartY;

        if (pointerOperation.mode === "resize") {
          return {
            ...previous,
            [pointerOperation.id]: {
              ...current,
              width: Math.min(Math.max(pointerOperation.windowStartWidth + deltaX, 430), window.innerWidth - current.x - 8),
              height: Math.min(Math.max(pointerOperation.windowStartHeight + deltaY, 300), window.innerHeight - current.y - 48)
            }
          };
        }

        const maxX = Math.max(window.innerWidth - current.width - 8, 0);
        const maxY = Math.max(window.innerHeight - 78, 0);
        return {
          ...previous,
          [pointerOperation.id]: {
            ...current,
            x: Math.min(Math.max(pointerOperation.windowStartX + deltaX, 0), maxX),
            y: Math.min(Math.max(pointerOperation.windowStartY + deltaY, 0), maxY)
          }
        };
      });
    };

    const endPointerOperation = () => setPointerOperation(null);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", endPointerOperation);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", endPointerOperation);
    };
  }, [pointerOperation]);

  const beginPointerOperation = (id: WindowId, mode: PointerOperation["mode"], event: ReactPointerEvent) => {
    if (window.innerWidth < 800 || windows[id].maximized) return;
    const current = windows[id];
    setPointerOperation({
      id,
      mode,
      pointerStartX: event.clientX,
      pointerStartY: event.clientY,
      windowStartX: current.x,
      windowStartY: current.y,
      windowStartWidth: current.width,
      windowStartHeight: current.height
    });
    focusWindow(id);
  };

  const handleDesktopItemClick = (id: WindowId) => {
    setDesktopSelection(id);
    if (window.matchMedia("(max-width: 760px)").matches) openWindow(id);
  };

  const restart = () => {
    setStartOpen(false);
    setPhase("booting");
  };

  return (
    <main className="desktop-root" onMouseDown={(event) => event.currentTarget === event.target && setDesktopSelection(null)}>
      <div className="desktop-wallpaper" />

      {phase === "booting" && <BootScreen />}
      {phase === "login" && <LoginScreen onLogOn={() => setPhase("desktop")} />}

      <section className="desktop-icons" aria-label="Desktop shortcuts">
        {desktopItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`desktop-icon ${desktopSelection === item.id ? "selected" : ""}`}
            onClick={() => handleDesktopItemClick(item.id)}
            onDoubleClick={() => openWindow(item.id)}
            onKeyDown={(event) => event.key === "Enter" && openWindow(item.id)}
          >
            <img src={item.iconPath} alt="" aria-hidden />
            <span>{item.label}</span>
          </button>
        ))}
      </section>

      <section className="window-layer" aria-label="Open windows">
        {(Object.keys(windows) as WindowId[]).map((id) => {
          const state = windows[id];
          if (!state.open || state.minimized) return null;
          const active = activeWindowId === id;
          return (
            <article
              key={id}
              className={`window glass window-frame ${active ? "active" : "inactive"} ${state.maximized ? "maximized" : ""}`}
              style={state.maximized ? { zIndex: state.z } : { left: state.x, top: state.y, width: state.width, height: state.height, zIndex: state.z }}
              onMouseDown={() => focusWindow(id)}
              aria-label={windowMeta[id].title}
            >
              <div
                className="title-bar"
                onPointerDown={(event) => beginPointerOperation(id, "drag", event)}
                onDoubleClick={() => toggleMaximize(id)}
              >
                <div className="title-bar-text title-with-icon">
                  <img src={windowMeta[id].iconPath} alt="" aria-hidden />
                  <span>{windowMeta[id].title}</span>
                </div>
                <div className="title-bar-controls" onPointerDown={(event) => event.stopPropagation()}>
                  <button type="button" aria-label="Minimize" onClick={() => minimizeWindow(id)} />
                  <button type="button" aria-label={state.maximized ? "Restore" : "Maximize"} onClick={() => toggleMaximize(id)} />
                  <button type="button" aria-label="Close" onClick={() => closeWindow(id)} />
                </div>
              </div>

              <div className="window-body portfolio-window-body">
                {renderWindowBody(id, {
                  openWindow,
                  explorerSelection,
                  setExplorerSelection,
                  experienceSelection,
                  setExperienceSelection,
                  projectSelection,
                  setProjectSelection,
                  search,
                  setSearch
                })}
              </div>
              {!state.maximized && (
                <button
                  type="button"
                  className="window-resize-handle"
                  aria-label={`Resize ${windowMeta[id].title}`}
                  onPointerDown={(event) => {
                    event.stopPropagation();
                    beginPointerOperation(id, "resize", event);
                  }}
                />
              )}
            </article>
          );
        })}
      </section>

      <Windows7Taskbar
        startOpen={startOpen}
        onToggleStart={() => setStartOpen((open) => !open)}
        onCloseStart={() => setStartOpen(false)}
        startItems={desktopItems}
        onStartItemClick={(id) => openWindow(id as WindowId)}
        taskButtons={openIds.map((id) => ({
          id,
          label: windowMeta[id].title,
          iconPath: windowMeta[id].iconPath,
          active: activeWindowId === id && !windows[id].minimized
        }))}
        onTaskButtonClick={(id) => handleTaskbarClick(id as WindowId)}
        clock={clock}
        profileName={resume.name}
        muted={muted}
        onToggleMuted={() => setMuted((value) => !value)}
        onShowDesktop={showDesktop}
        onRestart={restart}
      />
    </main>
  );
}

type WindowBodyContext = {
  openWindow: (id: WindowId) => void;
  explorerSelection: WindowId;
  setExplorerSelection: (id: WindowId) => void;
  experienceSelection: number;
  setExperienceSelection: (index: number) => void;
  projectSelection: number;
  setProjectSelection: (index: number) => void;
  search: string;
  setSearch: (value: string) => void;
};

function renderWindowBody(id: WindowId, context: WindowBodyContext) {
  switch (id) {
    case "explorer":
      return <PortfolioExplorer {...context} />;
    case "about":
      return <AboutNotepad />;
    case "experience":
      return (
        <RecordExplorer
          heading="Work Experience"
          records={resume.experience.map((item) => ({
            name: item.org,
            subtitle: item.role,
            dates: item.dates,
            location: item.location,
            bullets: item.bullets,
            iconPath: "/win7_icons/88.ico"
          }))}
          selection={context.experienceSelection}
          onSelectionChange={context.setExperienceSelection}
        />
      );
    case "projects":
      return (
        <RecordExplorer
          heading="Projects"
          records={resume.projects.map((project) => ({
            name: project.name,
            subtitle: project.stack,
            dates: project.dates,
            location: project.highlight ?? "Local project folder",
            bullets: project.bullets,
            iconPath: "/win7_icons/115.ico"
          }))}
          selection={context.projectSelection}
          onSelectionChange={context.setProjectSelection}
        />
      );
    case "skills":
      return <SkillsControlPanel />;
    case "education":
      return <EducationControlPanel />;
    case "resume":
      return <ResumeViewer />;
    case "contact":
      return <ContactCard />;
  }
}

function ExplorerToolbar({ search, setSearch }: { search?: string; setSearch?: (value: string) => void }) {
  return (
    <>
      <div className="explorer-navigation">
        <div className="navigation-buttons" aria-hidden="true">
          <button className="explorer-back-button" type="button" tabIndex={-1}>
            <span>←</span>
          </button>
          <button className="explorer-forward-button" type="button" tabIndex={-1} disabled>
            <span>→</span>
          </button>
        </div>
        <div className="address-bar">
          <img src="/win7_icons/123.ico" alt="" aria-hidden />
          <span>Computer</span><b>›</b><span>Local Disk (C:)</span><b>›</b><span>Users</span><b>›</b><span>Anthony</span>
        </div>
        <input
          className="explorer-search"
          type="search"
          aria-label="Search Anthony"
          placeholder="Search Anthony"
          value={search}
          onChange={(event) => setSearch?.(event.target.value)}
          readOnly={!setSearch}
        />
      </div>
      <div className="command-bar">
        <button type="button">Organize <span>▾</span></button>
        <button type="button">Include in library <span>▾</span></button>
        <button type="button">Share with <span>▾</span></button>
        <button type="button">New folder</button>
        <button type="button" className="command-help" aria-label="Help">?</button>
      </div>
    </>
  );
}

function PortfolioExplorer(context: WindowBodyContext) {
  const filteredFiles = explorerFiles.filter((file) => file.label.toLowerCase().includes(context.search.toLowerCase()));
  const selectedFile = explorerFiles.find((file) => file.id === context.explorerSelection) ?? explorerFiles[0];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, id: WindowId) => {
    if (event.key === "Enter") context.openWindow(id);
  };

  return (
    <div className="explorer-shell">
      <ExplorerToolbar search={context.search} setSearch={context.setSearch} />
      <div className="explorer-workspace">
        <ExplorerSidebar />
        <div className="file-area">
          <div className="file-column-headings"><span>Name</span><span>Date modified</span><span>Type</span></div>
          <div className="file-list" role="listbox" aria-label="Anthony Chung portfolio files">
            {filteredFiles.map((file) => (
              <button
                type="button"
                role="option"
                aria-selected={context.explorerSelection === file.id}
                key={file.id}
                className={`file-row ${context.explorerSelection === file.id ? "selected" : ""}`}
                onClick={() => context.setExplorerSelection(file.id)}
                onDoubleClick={() => context.openWindow(file.id)}
                onKeyDown={(event) => handleKeyDown(event, file.id)}
              >
                <span><img src={file.iconPath} alt="" aria-hidden />{file.label}</span>
                <span>{file.modified}</span>
                <span>{file.type}</span>
              </button>
            ))}
            {filteredFiles.length === 0 && <p className="empty-folder">No items match your search.</p>}
          </div>
        </div>
        <ExplorerPreview selectedId={selectedFile.id} onOpen={() => context.openWindow(selectedFile.id)} />
      </div>
      <div className="explorer-status"><span>{filteredFiles.length} items</span><span>1 item selected</span></div>
    </div>
  );
}

function ExplorerSidebar() {
  return (
    <nav className="explorer-sidebar" aria-label="Folder navigation">
      <p>Favorites</p>
      <button type="button"><img src="/win7_icons/1008.ico" alt="" /> Desktop</button>
      <button type="button"><img src="/win7_icons/184.ico" alt="" /> Downloads</button>
      <button type="button"><img src="/win7_icons/115.ico" alt="" /> Recent Places</button>
      <p>Libraries</p>
      <button type="button"><img src="/win7_icons/112.ico" alt="" /> Documents</button>
      <button type="button"><img src="/win7_icons/113.ico" alt="" /> Pictures</button>
      <p>Computer</p>
      <button type="button"><img src="/win7_icons/36.ico" alt="" /> Local Disk (C:)</button>
    </nav>
  );
}

function ExplorerPreview({ selectedId, onOpen }: { selectedId: WindowId; onOpen: () => void }) {
  const summaries: Record<WindowId, { title: string; type: string; lines: string[] }> = {
    explorer: { title: "Anthony Chung", type: "File folder", lines: [] },
    about: {
      title: "About Anthony.txt",
      type: "Text Document",
      lines: [
        resume.name,
        resume.tagline,
        `${resume.education.school} · ${resume.education.graduation}`,
        `${resume.location} · ${resume.email}`
      ]
    },
    experience: { title: "Work Experience", type: "File folder", lines: ["3 positions", "Product engineering, performance, and web operations"] },
    projects: { title: "Projects", type: "File folder", lines: ["DoFinance", "DotByDot · WildHacks 2025 finalist"] },
    skills: { title: "Technical Skills", type: "Control Panel item", lines: [resume.skills.languages.join(", "), "Frontend, backend, cloud, and testing tools"] },
    education: { title: "Education", type: "File folder", lines: [resume.education.school, resume.education.degree, `GPA ${resume.education.gpa}`] },
    resume: { title: "Anthony_Chung_Resume_2026.pdf", type: "Adobe Acrobat Document", lines: ["One-page résumé", "Updated July 2026"] },
    contact: { title: "Contact Anthony", type: "Contact File", lines: [resume.email, resume.phone, "LinkedIn and GitHub"] }
  };
  const summary = summaries[selectedId];

  return (
    <aside className="preview-pane" aria-label={`${summary.title} preview`}>
      <img className="preview-icon" src={windowMeta[selectedId].iconPath} alt="" aria-hidden />
      <h2>{summary.title}</h2>
      <p className="preview-type">{summary.type}</p>
      <div className="preview-rule" />
      {summary.lines.map((line) => <p key={line}>{line}</p>)}
      <button type="button" onClick={onOpen}>Open</button>
    </aside>
  );
}

function AboutNotepad() {
  return (
    <div className="notepad-shell">
      <div className="classic-menu" role="menubar"><button>File</button><button>Edit</button><button>Format</button><button>View</button><button>Help</button></div>
      <div className="notepad-paper" role="document">
        <p>{resume.name}</p>
        <p>{resume.tagline}</p>
        <p />
        <p>I am a {resume.education.degree} candidate at {resume.education.school}, graduating {resume.education.graduation.replace("Expected ", "")}.</p>
        <p />
        <p>My work focuses on product engineering, web performance, accessible interfaces, and tools that help people learn or make better decisions.</p>
        <p />
        <p>Location: {resume.location}</p>
        <p>Email: {resume.email}</p>
        <p>GitHub: {resume.github}</p>
        <p>LinkedIn: {resume.linkedin}</p>
      </div>
      <div className="notepad-status"><span>Ln 1, Col 1</span><span>100%</span><span>Windows (CRLF)</span><span>UTF-8</span></div>
    </div>
  );
}

type RecordItem = { name: string; subtitle: string; dates: string; location: string; bullets: string[]; iconPath: string };

function RecordExplorer({ heading, records, selection, onSelectionChange }: { heading: string; records: RecordItem[]; selection: number; onSelectionChange: (index: number) => void }) {
  const selected = records[selection] ?? records[0];
  return (
    <div className="explorer-shell record-explorer">
      <ExplorerToolbar />
      <div className="record-heading"><h2>{heading}</h2><span>{records.length} items</span></div>
      <div className="record-workspace">
        <div className="record-list" role="listbox" aria-label={heading}>
          {records.map((record, index) => (
            <button key={record.name} type="button" role="option" aria-selected={selection === index} className={selection === index ? "selected" : ""} onClick={() => onSelectionChange(index)}>
              <img src={record.iconPath} alt="" aria-hidden />
              <span><b>{record.name}</b><small>{record.subtitle}</small></span>
              <time>{record.dates}</time>
            </button>
          ))}
        </div>
        <article className="record-preview">
          <div className="record-title"><img src={selected.iconPath} alt="" aria-hidden /><div><h2>{selected.name}</h2><p>{selected.subtitle}</p></div></div>
          <dl><div><dt>Date</dt><dd>{selected.dates}</dd></div><div><dt>Location</dt><dd>{selected.location}</dd></div></dl>
          <ul>{selected.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
        </article>
      </div>
      <div className="explorer-status"><span>{records.length} items</span><span>{selected.name}</span></div>
    </div>
  );
}

function SkillsControlPanel() {
  const groups = [
    ["Languages", resume.skills.languages, "/win7_icons/77.ico"],
    ["Frontend", resume.skills.frontend, "/win7_icons/71.ico"],
    ["Backend and Cloud", resume.skills.backendCloud, "/win7_icons/179.ico"],
    ["Testing and Tools", resume.skills.testingTools, "/win7_icons/68.ico"]
  ] as const;

  return (
    <div className="control-panel-shell">
      <ExplorerToolbar />
      <div className="control-panel-content">
        <p className="breadcrumb">Control Panel › All Control Panel Items › Technical Skills</p>
        <h2>Adjust your technical settings</h2>
        <div className="control-panel-list">
          {groups.map(([label, values, icon]) => (
            <section key={label}><img src={icon} alt="" aria-hidden /><div><h3>{label}</h3><p>{values.join(" · ")}</p></div></section>
          ))}
        </div>
      </div>
    </div>
  );
}

function EducationControlPanel() {
  return (
    <div className="control-panel-shell">
      <ExplorerToolbar />
      <div className="control-panel-content education-panel">
        <p className="breadcrumb">Anthony › Documents › Education</p>
        <div className="education-title"><img src="/win7_icons/77.ico" alt="" aria-hidden /><div><h2>{resume.education.school}</h2><p>{resume.education.degree}</p></div></div>
        <dl className="education-facts"><div><dt>Graduation</dt><dd>{resume.education.graduation}</dd></div><div><dt>Cumulative GPA</dt><dd>{resume.education.gpa}</dd></div></dl>
        <h3>Relevant coursework</h3>
        <ul className="details-list">{resume.education.coursework.map((course) => <li key={course}>{course}</li>)}</ul>
        <h3>Honors</h3>
        <p>{resume.additional.honors.join(" · ")}</p>
      </div>
    </div>
  );
}

function ResumeViewer() {
  return (
    <div className="resume-viewer">
      <div className="classic-menu"><button>File</button><button>Edit</button><button>View</button><button>Tools</button><button>Help</button></div>
      <div className="pdf-toolbar">
        <a href="/Anthony_Chung_Resume_2026.pdf" download><img src="/win7_icons/90.ico" alt="" /> Save a Copy</a>
        <span className="toolbar-divider" />
        <button type="button">−</button><span>100%</span><button type="button">+</button>
        <span className="page-count">Page 1 / 1</span>
      </div>
      <iframe src="/Anthony_Chung_Resume_2026.pdf#view=FitH&toolbar=0" title="Anthony Chung résumé" />
    </div>
  );
}

function ContactCard() {
  return (
    <div className="contact-shell">
      <div className="contact-command-bar"><button type="button">Organize <span>▾</span></button><button type="button">E-mail</button><button type="button">Export</button></div>
      <article className="contact-card">
        <div className="contact-header"><img src="/win7accountpfp/user.bmp" alt="Generic Windows user tile" /><div><h2>{resume.name}</h2><p>Computer Science Student</p></div></div>
        <div className="contact-fields">
          <div><span>E-mail</span><a href={`mailto:${resume.email}`}>{resume.email}</a></div>
          <div><span>Mobile phone</span><a href={`tel:${resume.phoneHref}`}>{resume.phone}</a></div>
          <div><span>Location</span><p>{resume.location}</p></div>
          <div><span>LinkedIn</span><a href={resume.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/anthonytnchung</a></div>
          <div><span>GitHub</span><a href={resume.github} target="_blank" rel="noreferrer">github.com/anthonytchung</a></div>
        </div>
        <h3>Notes</h3><p>{resume.tagline}</p>
      </article>
    </div>
  );
}

function BootScreen() {
  return (
    <div className="boot-screen" role="status" aria-label="Windows is starting">
      <div className="boot-mark" aria-hidden><i /><i /><i /><i /></div>
      <p>Starting Windows</p>
      <small>© Microsoft Corporation</small>
    </div>
  );
}

function LoginScreen({ onLogOn }: { onLogOn: () => void }) {
  return (
    <div className="login-screen">
      <div className="login-brand"><span className="windows-flag">■</span><span>Windows 7</span></div>
      <button type="button" className="login-account" onClick={onLogOn}>
        <span className="account-frame"><img src="/win7accountpfp/user.bmp" alt="Generic Windows user tile" /></span>
        <strong>{resume.name}</strong>
        <span>Click to log on</span>
      </button>
      <div className="login-footer"><button type="button" aria-label="Ease of access">◉</button><p>Windows 7</p><button type="button" onClick={onLogOn}>Shut down <span>▾</span></button></div>
    </div>
  );
}
