import React, { useState } from "react";
import AccountLayout from "../../components/common/AccountLayout";
import { getCurrentUser } from "../../Services/authService";
import {
  getPreferences,
  savePreferences,
} from "../../Services/profileService";

const Toggle = ({ checked, onChange }) => (
  <label className="acc-switch">
    <input type="checkbox" checked={checked} onChange={onChange} />
    <span className="acc-slider" />
  </label>
);

const AccountSettingsPage = () => {
  const user = getCurrentUser();
  const [prefs, setPrefs] = useState(getPreferences());
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwMsg, setPwMsg] = useState(null);

  const togglePref = (key) => () => {
    const updated = { ...prefs, [key]: !prefs[key] };
    setPrefs(updated);
    savePreferences({ [key]: updated[key] });
  };

  const handlePassword = (e) => {
    e.preventDefault();
    if (!pw.current || !pw.next || !pw.confirm) {
      setPwMsg({ type: "error", text: "Please fill in all password fields." });
      return;
    }
    if (pw.next.length < 8) {
      setPwMsg({ type: "error", text: "New password must be at least 8 characters." });
      return;
    }
    if (pw.next !== pw.confirm) {
      setPwMsg({ type: "error", text: "New password and confirmation do not match." });
      return;
    }
    setPwMsg({ type: "success", text: "Password updated successfully." });
    setPw({ current: "", next: "", confirm: "" });
  };

  return (
    <AccountLayout
      title="Account Settings"
      subtitle="Manage your login details, preferences and account."
    >
      {/* Account info */}
      <div className="acc-card">
        <h4 className="acc-card-title">Account Information</h4>
        <div className="acc-detail-grid" style={{ marginTop: 14 }}>
          <div className="acc-detail">
            <label>Registered Email</label>
            <span>{user?.email}</span>
          </div>
          <div className="acc-detail">
            <label>Account Type</label>
            <span>
              {user?.role === "hiringManager" ? "Hiring Manager" : "Employee"}
            </span>
          </div>
        </div>
      </div>

      {/* Change password */}
      <div className="acc-card">
        <h4 className="acc-card-title">Change Password</h4>
        <p className="acc-card-sub">Use at least 8 characters for a strong password.</p>
        {pwMsg && (
          <div
            className="acc-saved"
            style={
              pwMsg.type === "error"
                ? { background: "#fdecea", color: "#c0392b", borderColor: "#f3c9c2" }
                : undefined
            }
          >
            <span>{pwMsg.type === "error" ? "!" : "✓"}</span> {pwMsg.text}
          </div>
        )}
        <form onSubmit={handlePassword}>
          <div className="acc-form-grid">
            <div className="acc-field acc-field-full">
              <label>Current Password</label>
              <input
                type="password"
                className="acc-input"
                value={pw.current}
                onChange={(e) => setPw({ ...pw, current: e.target.value })}
              />
            </div>
            <div className="acc-field">
              <label>New Password</label>
              <input
                type="password"
                className="acc-input"
                value={pw.next}
                onChange={(e) => setPw({ ...pw, next: e.target.value })}
              />
            </div>
            <div className="acc-field">
              <label>Confirm New Password</label>
              <input
                type="password"
                className="acc-input"
                value={pw.confirm}
                onChange={(e) => setPw({ ...pw, confirm: e.target.value })}
              />
            </div>
          </div>
          <div className="acc-actions">
            <button type="submit" className="acc-btn acc-btn-primary">
              Update Password
            </button>
          </div>
        </form>
      </div>

      {/* Communication preferences */}
      <div className="acc-card">
        <h4 className="acc-card-title">Communication Preferences</h4>
        <div className="acc-toggle-row">
          <div className="acc-toggle-text">
            <strong>Email notifications</strong>
            <span>Receive important updates over email.</span>
          </div>
          <Toggle checked={prefs.notifyEmail} onChange={togglePref("notifyEmail")} />
        </div>
        <div className="acc-toggle-row">
          <div className="acc-toggle-text">
            <strong>SMS notifications</strong>
            <span>Get time-sensitive alerts on your phone.</span>
          </div>
          <Toggle checked={prefs.notifySms} onChange={togglePref("notifySms")} />
        </div>
        <div className="acc-toggle-row">
          <div className="acc-toggle-text">
            <strong>Promotional emails</strong>
            <span>News, tips and product announcements.</span>
          </div>
          <Toggle checked={prefs.notifyPromotions} onChange={togglePref("notifyPromotions")} />
        </div>
      </div>

      {/* Danger zone */}
      <div className="acc-card acc-danger">
        <h4 className="acc-card-title">Deactivate Account</h4>
        <p className="acc-card-sub">
          Temporarily disable your account. You can reactivate by logging in again.
        </p>
        <button
          className="acc-btn acc-btn-danger"
          onClick={() =>
            alert("This is a demo. Account deactivation is disabled.")
          }
        >
          Deactivate Account
        </button>
      </div>
    </AccountLayout>
  );
};

export default AccountSettingsPage;
