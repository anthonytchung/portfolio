"use client";

/* eslint-disable @next/next/no-img-element -- Windows .ico assets need native browser rendering. */

import { useEffect, useRef, useState } from "react";

export type StartMenuItem = {
  id: string;
  label: string;
  iconPath: string;
};

export type TaskbarButton = {
  id: string;
  label: string;
  iconPath: string;
  active: boolean;
};

type Windows7TaskbarProps = {
  startOpen: boolean;
  onToggleStart: () => void;
  onCloseStart: () => void;
  startItems: StartMenuItem[];
  onStartItemClick: (id: string) => void;
  taskButtons: TaskbarButton[];
  onTaskButtonClick: (id: string) => void;
  clock: Date | null;
  profileName: string;
  muted: boolean;
  onToggleMuted: () => void;
  onShowDesktop: () => void;
  onRestart: () => void;
};

const rightPaneShortcuts = ["Documents", "Pictures", "Music", "Games", "Computer", "Control Panel", "Devices and Printers", "Default Programs", "Help and Support"];

export function Windows7Taskbar({
  startOpen,
  onToggleStart,
  onCloseStart,
  startItems,
  onStartItemClick,
  taskButtons,
  onTaskButtonClick,
  clock,
  profileName,
  muted,
  onToggleMuted,
  onShowDesktop,
  onRestart
}: Windows7TaskbarProps) {
  const startMenuRef = useRef<HTMLDivElement>(null);
  const [powerMenuOpen, setPowerMenuOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (startMenuRef.current && !startMenuRef.current.contains(event.target as Node)) {
        onCloseStart();
        setPowerMenuOpen(false);
      }
    };
    if (startOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [startOpen, onCloseStart]);

  return (
    <footer className="taskbar" aria-label="Windows taskbar">
      <div className="taskbar-start-shell" ref={startMenuRef}>
        <button className={`start-orb ${startOpen ? "open" : ""}`} type="button" onClick={onToggleStart} aria-label="Start">
          <img src="/icons/win7start.png" alt="" aria-hidden />
        </button>

        {startOpen && (
          <div className="start-menu" role="dialog" aria-label="Start menu">
            <div className="start-menu-left">
              <div className="start-programs">
                {startItems.map((item) => (
                  <button key={item.id} type="button" className="start-link" onClick={() => onStartItemClick(item.id)}>
                    <img src={item.iconPath} alt="" aria-hidden />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
              <button type="button" className="all-programs">All Programs <span>▶</span></button>
              <div className="start-search-box"><input type="search" placeholder="Search programs and files" aria-label="Search programs and files" /></div>
            </div>

            <div className="start-menu-right">
              <div className="start-profile-avatar">
                <img src="/win7pfp-border.png" alt="" aria-hidden className="start-profile-border" />
                <img src="/win7accountpfp/user.bmp" alt="Generic Windows user tile" className="start-profile-photo" />
              </div>
              <button type="button" className="start-profile-name" onClick={() => onStartItemClick("explorer")}>{profileName}</button>
              <div className="start-side-links">
                {rightPaneShortcuts.map((item) => <button key={item} type="button">{item}</button>)}
              </div>
              <div className="start-power">
                <button type="button" className="shutdown-main" onClick={onRestart}>Shut down</button>
                <button type="button" className="shutdown-arrow" aria-label="More shutdown options" onClick={() => setPowerMenuOpen((open) => !open)}>▸</button>
                {powerMenuOpen && (
                  <div className="power-menu">
                    <button type="button" onClick={onCloseStart}>Switch user</button>
                    <button type="button" onClick={onCloseStart}>Log off</button>
                    <button type="button" onClick={onRestart}>Restart</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="taskbar-programs">
        <div className="pinned-programs" aria-label="Pinned programs">
          <button type="button" aria-label="Windows Explorer" onClick={() => onStartItemClick("explorer")}><img src="/win7_icons/3.ico" alt="" /></button>
        </div>
        <div className="taskbar-windows">
          {taskButtons.map((item) => (
            <button
              key={item.id}
              className={`task-button ${item.active ? "active" : ""}`}
              type="button"
              onClick={() => onTaskButtonClick(item.id)}
              aria-label={item.label}
              title={item.label}
            >
              <img src={item.iconPath} alt="" aria-hidden />
              <span className="task-label" aria-hidden>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="taskbar-tray">
        <button type="button" className="tray-expand" aria-label="Show hidden icons">▴</button>
        <img src="/win7_icons/179.ico" alt="Network access" title="Network access" />
        <button type="button" className="volume-button" onClick={onToggleMuted} aria-label={muted ? "Unmute Windows sounds" : "Mute Windows sounds"} title={muted ? "Windows sounds muted" : "Windows sounds on"}>
          <img src="/win7_icons/176.ico" alt="" aria-hidden />
          {muted && <span aria-hidden>×</span>}
        </button>
        <div className="taskbar-clock" aria-label={clock?.toLocaleString() ?? "System clock"}>
          <span>{clock?.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }) ?? "--:--"}</span>
          <span>{clock?.toLocaleDateString(undefined, { month: "numeric", day: "numeric", year: "numeric" }) ?? "--/--/----"}</span>
        </div>
        <button type="button" className="show-desktop" onClick={onShowDesktop} aria-label="Show desktop" title="Show desktop" />
      </div>
    </footer>
  );
}
