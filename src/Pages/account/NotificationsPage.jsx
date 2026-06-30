import React, { useState } from "react";
import AccountLayout from "../../components/common/AccountLayout";
import { getCurrentUser } from "../../Services/authService";
import { getPreferences, savePreferences } from "../../Services/profileService";

const Toggle = ({ checked, onChange }) => (
  <label className="acc-switch">
    <input type="checkbox" checked={checked} onChange={onChange} />
    <span className="acc-slider" />
  </label>
);

const employeeFeed = [
  { color: "#2a5db0", icon: "💼", title: "New project matches your skills", text: "A React project at TechNova matches your profile. Apply now.", time: "2 hours ago", unread: true },
  { color: "#4caf7d", icon: "✓", title: "Application viewed", text: "Your application for 'Senior Frontend Engineer' was viewed by the hiring manager.", time: "1 day ago", unread: true },
  { color: "#f0a430", icon: "★", title: "Profile strength improved", text: "Adding your latest skills boosted your profile completion.", time: "3 days ago", unread: false },
  { color: "#8e7cc3", icon: "🔔", title: "Interview reminder", text: "You have an interview scheduled for the FinEdge project tomorrow.", time: "4 days ago", unread: false },
];

const managerFeed = [
  { color: "#2a5db0", icon: "👤", title: "New candidate applied", text: "Aarav Sharma applied to your 'Cloud Engineer' opening.", time: "1 hour ago", unread: true },
  { color: "#4caf7d", icon: "✓", title: "Resource added", text: "A new resource was successfully added to your talent pool.", time: "5 hours ago", unread: true },
  { color: "#f0a430", icon: "★", title: "High-match candidate", text: "3 candidates strongly match your 'React Native Developer' role.", time: "2 days ago", unread: false },
  { color: "#8e7cc3", icon: "🔔", title: "Weekly summary", text: "12 new applications received across your active openings.", time: "5 days ago", unread: false },
];

const NotificationsPage = () => {
  const user = getCurrentUser();
  const [prefs, setPrefs] = useState(getPreferences());
  const feed = user?.role === "hiringManager" ? managerFeed : employeeFeed;

  const togglePref = (key) => () => {
    const updated = { ...prefs, [key]: !prefs[key] };
    setPrefs(updated);
    savePreferences({ [key]: updated[key] });
  };

  return (
    <AccountLayout
      title="Notifications"
      subtitle="Stay on top of activity and choose what you hear about."
    >
      {/* Recent activity */}
      <div className="acc-card">
        <h4 className="acc-card-title">Recent Activity</h4>
        <p className="acc-card-sub">Your latest updates on Career Portal.</p>
        {feed.map((n, i) => (
          <div
            key={i}
            className={`acc-notif ${n.unread ? "acc-unread" : ""}`}
          >
            <div className="acc-notif-dot" style={{ backgroundColor: n.color }}>
              {n.icon}
            </div>
            <div className="acc-notif-body">
              <strong>{n.title}</strong>
              <p>{n.text}</p>
              <span className="acc-notif-time">{n.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Notification preferences */}
      <div className="acc-card">
        <h4 className="acc-card-title">Notification Preferences</h4>
        <p className="acc-card-sub">Choose which alerts you want to receive.</p>
        <div className="acc-toggle-row">
          <div className="acc-toggle-text">
            <strong>
              {user?.role === "hiringManager" ? "New applicants" : "Job alerts"}
            </strong>
            <span>
              {user?.role === "hiringManager"
                ? "When candidates apply to your openings."
                : "When new projects match your profile."}
            </span>
          </div>
          <Toggle checked={prefs.notifyJobAlerts} onChange={togglePref("notifyJobAlerts")} />
        </div>
        <div className="acc-toggle-row">
          <div className="acc-toggle-text">
            <strong>Application updates</strong>
            <span>Status changes and progress updates.</span>
          </div>
          <Toggle checked={prefs.notifyApplicationUpdates} onChange={togglePref("notifyApplicationUpdates")} />
        </div>
        <div className="acc-toggle-row">
          <div className="acc-toggle-text">
            <strong>Messages</strong>
            <span>Direct messages and replies.</span>
          </div>
          <Toggle checked={prefs.notifyMessages} onChange={togglePref("notifyMessages")} />
        </div>
        <div className="acc-toggle-row">
          <div className="acc-toggle-text">
            <strong>Promotions & tips</strong>
            <span>Occasional product news and recommendations.</span>
          </div>
          <Toggle checked={prefs.notifyPromotions} onChange={togglePref("notifyPromotions")} />
        </div>
      </div>
    </AccountLayout>
  );
};

export default NotificationsPage;
