import React from "react";
import { useNavigate } from "react-router-dom";
import AccountLayout from "../../components/common/AccountLayout";
import { getProfile, getProfileCompletion } from "../../Services/profileService";

const getInitials = (name) => {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] || "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
};

const ProfilePage = () => {
  const navigate = useNavigate();
  const profile = getProfile();
  const completion = getProfileCompletion(profile);
  const isManager = profile.role === "hiringManager";

  return (
    <AccountLayout
      title="My Profile"
      subtitle="This is how your profile appears across Career Portal."
    >
      {/* Header card */}
      <div className="acc-card">
        <div className="acc-profile-head">
          <div className="acc-avatar">{getInitials(profile.fullName)}</div>
          <div style={{ flex: 1 }}>
            <h3 className="acc-profile-name">{profile.fullName}</h3>
            <p className="acc-profile-headline">{profile.headline}</p>
            <div className="acc-profile-meta">
              <span>📍 {profile.location}</span>
              <span>✉️ {profile.email}</span>
              <span>📞 {profile.phone}</span>
            </div>
            <div style={{ marginTop: 12 }}>
              <span className="acc-badge">
                {isManager ? "Hiring Manager" : "Employee"}
              </span>
            </div>
          </div>
          <button
            className="acc-btn acc-btn-primary"
            onClick={() => navigate("/profile/update")}
          >
            Edit Profile
          </button>
        </div>

        <div className="acc-completion">
          <div className="acc-completion-top">
            <span>Profile completion</span>
            <strong>{completion}%</strong>
          </div>
          <div className="acc-progress">
            <div
              className="acc-progress-fill"
              style={{ width: `${completion}%` }}
            />
          </div>
        </div>
      </div>

      {/* About */}
      <div className="acc-card">
        <h4 className="acc-card-title">About</h4>
        <p style={{ margin: 0, fontSize: 14, color: "#4a5870", lineHeight: 1.6 }}>
          {profile.about}
        </p>
      </div>

      {/* Skills */}
      <div className="acc-card">
        <h4 className="acc-card-title">
          {isManager ? "Areas of Expertise" : "Key Skills"}
        </h4>
        <p className="acc-card-sub">Highlighted strengths on your profile.</p>
        <div className="acc-chips">
          {profile.skills.map((skill) => (
            <span key={skill} className="acc-chip">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="acc-card">
        <h4 className="acc-card-title">Professional Details</h4>
        <div className="acc-detail-grid" style={{ marginTop: 14 }}>
          <div className="acc-detail">
            <label>Experience</label>
            <span>{profile.experienceYears} years</span>
          </div>
          <div className="acc-detail">
            <label>Grade</label>
            <span>{profile.grade}</span>
          </div>
          <div className="acc-detail">
            <label>{isManager ? "Team" : "Department"}</label>
            <span>{profile.department}</span>
          </div>
          <div className="acc-detail">
            <label>Company</label>
            <span>{profile.company}</span>
          </div>
          <div className="acc-detail">
            <label>Education</label>
            <span>{profile.education.degree}</span>
          </div>
          <div className="acc-detail">
            <label>Institution</label>
            <span>
              {profile.education.institution} · {profile.education.year}
            </span>
          </div>
          <div className="acc-detail">
            <label>Languages</label>
            <span>{profile.languages.join(", ")}</span>
          </div>
          <div className="acc-detail">
            <label>Availability</label>
            <span>{profile.availability}</span>
          </div>
        </div>
      </div>
    </AccountLayout>
  );
};

export default ProfilePage;
