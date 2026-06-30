import React from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { getCurrentUser, logout } from "../../Services/authService";
import ProfileMenu from "./ProfileMenu";
import "./AccountLayout.css";

const NAV_ITEMS = [
  { key: "profile", label: "My Profile", path: "/profile", icon: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
  )},
  { key: "update", label: "Update Profile", path: "/profile/update", icon: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
  )},
  { key: "settings", label: "Account Settings", path: "/settings", icon: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
  )},
  { key: "notifications", label: "Notifications", path: "/notifications", icon: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
  )},
  { key: "privacy", label: "Privacy & Security", path: "/privacy", icon: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
  )},
  { key: "help", label: "Help & Support", path: "/help", icon: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
  )},
];

/**
 * Shared chrome for all account pages: branded topbar with the profile menu,
 * a left navigation rail, and a content area.
 */
const AccountLayout = ({ title, subtitle, children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getCurrentUser();

  const roleLabel = user?.role === "hiringManager" ? "Hiring Manager" : "Employee";
  const dashboardPath =
    user?.role === "hiringManager"
      ? "/hiring-manager/dashboard"
      : "/employee/dashboard";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="acc-page">
      <header className="hm-topbar">
        <h1
          className="acc-brand"
          onClick={() => navigate(dashboardPath)}
          role="button"
        >
          Career Portal
        </h1>
        <div className="hm-topbar-user">
          <ProfileMenu user={user} roleLabel={roleLabel} onLogout={handleLogout} />
        </div>
      </header>

      <div className="acc-shell">
        <aside className="acc-nav">
          <Link to={dashboardPath} className="acc-back">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
            Back to Dashboard
          </Link>
          <nav>
            {NAV_ITEMS.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.key}
                  to={item.path}
                  className={`acc-nav-item ${active ? "acc-nav-active" : ""}`}
                >
                  <span className="acc-nav-icon">{item.icon}</span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="acc-content">
          {(title || subtitle) && (
            <div className="acc-content-head">
              {title && <h2>{title}</h2>}
              {subtitle && <p>{subtitle}</p>}
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
};

export default AccountLayout;
