import React, { useState } from "react";

const GRADES = ["P1", "P2", "P3", "P4", "P5"];
const AVAILABILITY = ["Available", "Partially Available", "Unavailable"];

const EMPTY_FORM = {
  name: "",
  title: "",
  grade: "P3",
  experience: "",
  location: "",
  availability: "Available",
  availableSince: "",
  projectName: "",
  primarySkill: "",
  domain: "",
  skills: "",
};

const AddResourceModal = ({ onClose, onSave }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const result = onSave(form);
    if (result && !result.success) {
      setError(result.error);
    }
  };

  return (
    <div className="hm-modal-overlay" onClick={onClose}>
      <div className="hm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="hm-modal-head">
          <h3>Add New Resource</h3>
          <button type="button" className="hm-modal-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <form className="hm-modal-form" onSubmit={handleSubmit}>
          {error && <div className="hm-modal-error">{error}</div>}

          <div className="hm-form-row">
            <div className="hm-form-field">
              <label>Full Name *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Rahul Das"
              />
            </div>
            <div className="hm-form-field">
              <label>Title *</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Senior UX Designer"
              />
            </div>
          </div>

          <div className="hm-form-row">
            <div className="hm-form-field">
              <label>Grade</label>
              <select name="grade" value={form.grade} onChange={handleChange}>
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
            <div className="hm-form-field">
              <label>Experience (yrs)</label>
              <input
                type="number"
                min="0"
                name="experience"
                value={form.experience}
                onChange={handleChange}
                placeholder="e.g. 9"
              />
            </div>
            <div className="hm-form-field">
              <label>Location</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Bangalore"
              />
            </div>
          </div>

          <div className="hm-form-row">
            <div className="hm-form-field">
              <label>Availability</label>
              <select
                name="availability"
                value={form.availability}
                onChange={handleChange}
              >
                {AVAILABILITY.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
            {form.availability === "Available" && (
              <div className="hm-form-field">
                <label>Available Since (days)</label>
                <input
                  type="number"
                  min="0"
                  name="availableSince"
                  value={form.availableSince}
                  onChange={handleChange}
                  placeholder="e.g. 45"
                />
              </div>
            )}
            <div className="hm-form-field">
              <label>Project</label>
              <input
                name="projectName"
                value={form.projectName}
                onChange={handleChange}
                placeholder="e.g. P&G PEGA Exit"
              />
            </div>
          </div>

          <div className="hm-form-row">
            <div className="hm-form-field">
              <label>Primary Skill</label>
              <input
                name="primarySkill"
                value={form.primarySkill}
                onChange={handleChange}
                placeholder="e.g. React"
              />
            </div>
            <div className="hm-form-field">
              <label>Domain</label>
              <input
                name="domain"
                value={form.domain}
                onChange={handleChange}
                placeholder="e.g. Design"
              />
            </div>
          </div>

          <div className="hm-form-field">
            <label>Skills (comma separated)</label>
            <input
              name="skills"
              value={form.skills}
              onChange={handleChange}
              placeholder="e.g. React, TypeScript, GraphQL, Node.js, Docker"
            />
          </div>

          <div className="hm-modal-actions">
            <button type="button" className="hm-btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="hm-btn-primary">
              Add Resource
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddResourceModal;
