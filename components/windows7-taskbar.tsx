"use client";

import { useEffect, useRef } from "react";

export type StartMenuItem = {
  id: string;
  label: string;
  iconPath: string;
};

export type TaskbarButton = {
  id: string;
  label: string;
};

type Windows7TaskbarProps = {
  startOpen: boolean;
  onToggleStart: () => void;
  onCloseStart: () => void;
  startItems: StartMenuItem[];
  onStartItemClick: (id: string) => void;
  taskButtons: TaskbarButton[];
  onTaskButtonClick: (id: string) => void;
  clock: Date;
  profileName: string;
  profileRole: string;
};

const rightPaneShortcuts = ["Documents", "Pictures", "Music", "Computer", "Control Panel", "Help and Support"];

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
  profileRole
}: Windows7TaskbarProps) {
  const startMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (startMenuRef.current && !startMenuRef.current.contains(event.target as Node)) {
        onCloseStart();
      }
    };
    if (startOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [startOpen, onCloseStart]);

  return (
    <footer className="taskbar">
      <div className="taskbar-start-shell" ref={startMenuRef}>
        <button className="start-btn" type="button" onClick={onToggleStart}>
          <img src="/icons/win7start.png" alt="" aria-hidden className="start-btn-icon" />
          <span>Start</span>
        </button>
        {startOpen && (
          <div className="start-menu start-menu-win7">
            <div className="start-menu-left">
              {startItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="start-link"
                  onClick={() => {
                    onStartItemClick(item.id);
                    onCloseStart();
                  }}
                >
                  <img src={item.iconPath} alt="" aria-hidden />
                  <span>{item.label}</span>
                </button>
              ))}
              <a className="start-link" href="/Anthony_Chung_Resume_2026.pdf" download onClick={onCloseStart}>
                <img src="/win7_icons/17.ico" alt="" aria-hidden />
                <span>Download Resume</span>
              </a>
              <div className="start-search-box">
                <input type="text" placeholder="Search programs and files" readOnly />
              </div>
            </div>
            <div className="start-menu-right">
              <div className="start-profile">
                <div className="start-profile-avatar">
                  <img src="/win7pfp-border.png" alt="" aria-hidden className="start-profile-border" />
                  <img src="/win7accountpfp/user.bmp" alt={`${profileName} avatar`} className="start-profile-photo" />
                </div>
                <div>
                  <p className="start-profile-name">{profileName}</p>
                  <p className="start-profile-role">{profileRole}</p>
                </div>
              </div>
              <div className="start-side-links">
                {rightPaneShortcuts.map((item) => (
                  <button key={item} type="button" className="start-side-link">
                    {item}
                  </button>
                ))}
              </div>
              <button type="button" className="start-shutdown">
                Shut down
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="taskbar-windows">
        {taskButtons.map((item) => (
          <button key={item.id} className="task-button" type="button" onClick={() => onTaskButtonClick(item.id)}>
            {item.label}
          </button>
        ))}
      </div>

      <div className="taskbar-tray">
        <div className="tray-icons">
          <img src="/win7_icons/95.ico" alt="" aria-hidden />
          <img src="/win7_icons/1025.ico" alt="" aria-hidden />
          <img src="/win7_icons/194.ico" alt="" aria-hidden />
        </div>
        <div className="taskbar-clock">
          <span>{clock.toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
          <span>{clock.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}</span>
        </div>
      </div>
    </footer>
  );
}
