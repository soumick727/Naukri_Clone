import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProfileMenu.css";

/** Icons (inline SVG, no external deps) */
const Icon = {
  user: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  edit: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  ),
  settings: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  bell: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  help: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  logout: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  ),
  chevron: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  ),
};

const getInitials = (name) => {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] || "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
};

/**
 * Naukri-style profile dropdown for the dashboard topbar.
 *
 * Props:
 *  - user: { fullName, email, role }
 *  - roleLabel: display label e.g. "Employee" / "Hiring Manager"
 *  - onLogout: () => void
 *  - onNavigate?: (key) => void   // key: "profile" | "update" | "settings" | "notifications" | "privacy" | "help"
 */
const ProfileMenu = ({ user, roleLabel, onLogout, onNavigate }) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const ref = useRef(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const fullName = user?.fullName || "Guest";
  const email = user?.email || "";

  const showToast = (message) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  };

  const ROUTES = {
    profile: "/profile",
    update: "/profile/update",
    settings: "/settings",
    notifications: "/notifications",
    privacy: "/privacy",
    help: "/help",
  };

  const handleItem = (key, label) => {
    setOpen(false);
    if (onNavigate) {
      onNavigate(key);
    } else if (ROUTES[key]) {
      navigate(ROUTES[key]);
    } else {
      showToast(`${label} is coming soon.`);
    }
  };

  const menuItems = [
    { key: "profile", label: "View Profile", icon: Icon.user },
    { key: "update", label: "Update Profile", icon: Icon.edit },
    { key: "settings", label: "Account Settings", icon: Icon.settings },
    { key: "notifications", label: "Notifications", icon: Icon.bell },
    { key: "privacy", label: "Privacy & Security", icon: Icon.shield },
    { key: "help", label: "Help & Support", icon: Icon.help },
  ];

  return (
    <div className="pm-wrap" ref={ref}>
      <button
        type="button"
        className={`pm-trigger ${open ? "pm-trigger-open" : ""}`}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
      >
        <span className="pm-avatar">{getInitials(fullName)}</span>
        <span className="pm-trigger-text">
          <span className="pm-trigger-name">{fullName}</span>
          <span className="pm-trigger-role">{roleLabel}</span>
        </span>
        <span className={`pm-chevron ${open ? "pm-chevron-up" : ""}`}>
          {Icon.chevron}
        </span>
      </button>

      {open && (
        <div className="pm-dropdown" role="menu">
          <div className="pm-header">
            <span className="pm-avatar pm-avatar-lg">
              {getInitials(fullName)}
            </span>
            <div className="pm-header-info">
              <span className="pm-header-name">{fullName}</span>
              {email && <span className="pm-header-email">{email}</span>}
              <span className="pm-header-badge">{roleLabel}</span>
            </div>
          </div>

          <button
            type="button"
            className="pm-view-profile"
            onClick={() => handleItem("profile", "View Profile")}
          >
            View &amp; Edit Profile
          </button>

          <div className="pm-divider" />

          <ul className="pm-list">
            {menuItems.map((item) => (
              <li key={item.key}>
                <button
                  type="button"
                  className="pm-item"
                  onClick={() => handleItem(item.key, item.label)}
                  role="menuitem"
                >
                  <span className="pm-item-icon">{item.icon}</span>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="pm-divider" />

          <button
            type="button"
            className="pm-item pm-logout"
            onClick={() => {
              setOpen(false);
              onLogout();
            }}
            role="menuitem"
          >
            <span className="pm-item-icon">{Icon.logout}</span>
            Logout
          </button>
        </div>
      )}

      {toast && <div className="pm-toast">{toast}</div>}
    </div>
  );
};

export default ProfileMenu;
