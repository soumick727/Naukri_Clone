import React, { useState } from "react";
import AccountLayout from "../../components/common/AccountLayout";
import { getPreferences, savePreferences } from "../../Services/profileService";

const Toggle = ({ checked, onChange }) => (
  <label className="acc-switch">
    <input type="checkbox" checked={checked} onChange={onChange} />
    <span className="acc-slider" />
  </label>
);

const sessions = [
  { device: "Windows · Chrome", location: "Bengaluru, India", current: true, time: "Active now" },
  { device: "Android · Career Portal App", location: "Bengaluru, India", current: false, time: "2 days ago" },
  { device: "macOS · Safari", location: "Mumbai, India", current: false, time: "1 week ago" },
];

const PrivacySecurityPage = () => {
  const [prefs, setPrefs] = useState(getPreferences());

  const togglePref = (key) => () => {
    const updated = { ...prefs, [key]: !prefs[key] };
    setPrefs(updated);
    savePreferences({ [key]: updated[key] });
  };

  return (
    <AccountLayout
      title="Privacy & Security"
      subtitle="Control who can see your information and keep your account secure."
    >
      {/* Privacy */}
      <div className="acc-card">
        <h4 className="acc-card-title">Privacy</h4>
        <div className="acc-toggle-row">
          <div className="acc-toggle-text">
            <strong>Profile visibility</strong>
            <span>Allow recruiters and managers to discover your profile.</span>
          </div>
          <Toggle checked={prefs.profileVisible} onChange={togglePref("profileVisible")} />
        </div>
        <div className="acc-toggle-row">
          <div className="acc-toggle-text">
            <strong>Show contact information</strong>
            <span>Display your phone and email on your public profile.</span>
          </div>
          <Toggle checked={prefs.showContactInfo} onChange={togglePref("showContactInfo")} />
        </div>
      </div>

      {/* Security */}
      <div className="acc-card">
        <h4 className="acc-card-title">Security</h4>
        <div className="acc-toggle-row">
          <div className="acc-toggle-text">
            <strong>Two-factor authentication</strong>
            <span>Add an extra layer of security when signing in.</span>
          </div>
          <Toggle checked={prefs.twoFactor} onChange={togglePref("twoFactor")} />
        </div>
        <div className="acc-toggle-row">
          <div className="acc-toggle-text">
            <strong>New sign-in alerts</strong>
            <span>Get notified about logins from new devices.</span>
          </div>
          <Toggle checked={prefs.activeSessionsAlert} onChange={togglePref("activeSessionsAlert")} />
        </div>
      </div>

      {/* Active sessions */}
      <div className="acc-card">
        <h4 className="acc-card-title">Active Sessions</h4>
        <p className="acc-card-sub">Devices currently signed in to your account.</p>
        {sessions.map((s, i) => (
          <div className="acc-toggle-row" key={i}>
            <div className="acc-toggle-text">
              <strong>
                {s.device}{" "}
                {s.current && (
                  <span className="acc-badge" style={{ marginLeft: 6 }}>
                    This device
                  </span>
                )}
              </strong>
              <span>
                {s.location} · {s.time}
              </span>
            </div>
            {!s.current && (
              <button
                className="acc-btn acc-btn-ghost"
                style={{ padding: "7px 14px", fontSize: 13 }}
                onClick={() => alert("This is a demo. Session revoke is disabled.")}
              >
                Sign out
              </button>
            )}
          </div>
        ))}
      </div>
    </AccountLayout>
  );
};

export default PrivacySecurityPage;
