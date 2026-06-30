import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AccountLayout from "../../components/common/AccountLayout";
import { getProfile, saveProfile } from "../../Services/profileService";

const UpdateProfilePage = () => {
  const navigate = useNavigate();
  const initial = getProfile();

  const [form, setForm] = useState({
    fullName: initial.fullName,
    headline: initial.headline,
    phone: initial.phone,
    location: initial.location,
    experienceYears: initial.experienceYears,
    grade: initial.grade,
    department: initial.department,
    company: initial.company,
    about: initial.about,
    skills: (initial.skills || []).join(", "),
    degree: initial.education?.degree || "",
    institution: initial.education?.institution || "",
    eduYear: initial.education?.year || "",
    languages: (initial.languages || []).join(", "),
    availability: initial.availability,
  });
  const [saved, setSaved] = useState(false);

  const update = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveProfile({
      fullName: form.fullName,
      headline: form.headline,
      phone: form.phone,
      location: form.location,
      experienceYears: Number(form.experienceYears) || 0,
      grade: form.grade,
      department: form.department,
      company: form.company,
      about: form.about,
      skills: form.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      education: {
        degree: form.degree,
        institution: form.institution,
        year: form.eduYear,
      },
      languages: form.languages
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      availability: form.availability,
    });
    setSaved(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AccountLayout
      title="Update Profile"
      subtitle="Keep your information current so the right opportunities find you."
    >
      {saved && (
        <div className="acc-saved">
          <span>✓</span> Your profile has been updated successfully.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="acc-card">
          <h4 className="acc-card-title">Basic Information</h4>
          <p className="acc-card-sub">Your name and how you present yourself.</p>
          <div className="acc-form-grid">
            <div className="acc-field">
              <label>Full Name</label>
              <input className="acc-input" value={form.fullName} onChange={update("fullName")} />
            </div>
            <div className="acc-field">
              <label>Headline</label>
              <input className="acc-input" value={form.headline} onChange={update("headline")} />
            </div>
            <div className="acc-field">
              <label>Phone</label>
              <input className="acc-input" value={form.phone} onChange={update("phone")} />
            </div>
            <div className="acc-field">
              <label>Location</label>
              <input className="acc-input" value={form.location} onChange={update("location")} />
            </div>
            <div className="acc-field acc-field-full">
              <label>About</label>
              <textarea className="acc-textarea" value={form.about} onChange={update("about")} />
            </div>
          </div>
        </div>

        <div className="acc-card">
          <h4 className="acc-card-title">Professional Details</h4>
          <div className="acc-form-grid">
            <div className="acc-field">
              <label>Experience (years)</label>
              <input type="number" min="0" className="acc-input" value={form.experienceYears} onChange={update("experienceYears")} />
            </div>
            <div className="acc-field">
              <label>Grade</label>
              <input className="acc-input" value={form.grade} onChange={update("grade")} />
            </div>
            <div className="acc-field">
              <label>Department / Team</label>
              <input className="acc-input" value={form.department} onChange={update("department")} />
            </div>
            <div className="acc-field">
              <label>Company</label>
              <input className="acc-input" value={form.company} onChange={update("company")} />
            </div>
            <div className="acc-field acc-field-full">
              <label>Skills (comma separated)</label>
              <input className="acc-input" value={form.skills} onChange={update("skills")} />
            </div>
            <div className="acc-field">
              <label>Availability</label>
              <select className="acc-select" value={form.availability} onChange={update("availability")}>
                <option>Available</option>
                <option>Partially Available</option>
                <option>Not Available</option>
              </select>
            </div>
            <div className="acc-field">
              <label>Languages (comma separated)</label>
              <input className="acc-input" value={form.languages} onChange={update("languages")} />
            </div>
          </div>
        </div>

        <div className="acc-card">
          <h4 className="acc-card-title">Education</h4>
          <div className="acc-form-grid">
            <div className="acc-field">
              <label>Degree</label>
              <input className="acc-input" value={form.degree} onChange={update("degree")} />
            </div>
            <div className="acc-field">
              <label>Institution</label>
              <input className="acc-input" value={form.institution} onChange={update("institution")} />
            </div>
            <div className="acc-field">
              <label>Year</label>
              <input className="acc-input" value={form.eduYear} onChange={update("eduYear")} />
            </div>
          </div>

          <div className="acc-actions">
            <button type="submit" className="acc-btn acc-btn-primary">
              Save Changes
            </button>
            <button
              type="button"
              className="acc-btn acc-btn-ghost"
              onClick={() => navigate("/profile")}
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </AccountLayout>
  );
};

export default UpdateProfilePage;
