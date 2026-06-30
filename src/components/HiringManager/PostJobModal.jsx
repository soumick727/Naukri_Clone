import React, { useState } from "react";

const GRADES = ["P1", "P2", "P3", "P4", "P5"];

const today = new Date().toISOString().slice(0, 10);

const EMPTY_FORM = {
  title: "",
  postingDate: today,
  initiator: "",
  grade: "P3",
  expMin: "",
  expMax: "",
  location: "",
  skillCluster: "",
  skills: "",
  description: "",
};

const PostJobModal = ({ onClose, onSave, defaultInitiator = "" }) => {
  const [form, setForm] = useState({ ...EMPTY_FORM, initiator: defaultInitiator });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Job Title is required.");
      return;
    }
    if (!form.initiator.trim()) {
      setError("Initiator name is required.");
      return;
    }
    if (form.expMin && form.expMax && Number(form.expMin) > Number(form.expMax)) {
      setError("Minimum experience cannot exceed maximum experience.");
      return;
    }

    const result = onSave(form);
    if (result && !result.success) {
      setError(result.error);
    }
  };

  return (
    <div className="hm-modal-overlay" onClick={onClose}>
      <div className="hm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="hm-modal-head">
          <h3>Post a New Job</h3>
          <button type="button" className="hm-modal-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <form className="hm-modal-form" onSubmit={handleSubmit}>
          {error && <div className="hm-modal-error">{error}</div>}

          <div className="hm-form-row">
            <div className="hm-form-field">
              <label>Job Title *</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Senior Frontend Engineer"
              />
            </div>
            <div className="hm-form-field">
              <label>Job Posting Date</label>
              <input
                type="date"
                name="postingDate"
                value={form.postingDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="hm-form-row">
            <div className="hm-form-field">
              <label>Initiator Name *</label>
              <input
                name="initiator"
                value={form.initiator}
                onChange={handleChange}
                placeholder="e.g. Neha Kapoor"
              />
            </div>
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
          </div>

          <div className="hm-form-row">
            <div className="hm-form-field">
              <label>Experience Min (yrs)</label>
              <input
                type="number"
                min="0"
                name="expMin"
                value={form.expMin}
                onChange={handleChange}
                placeholder="e.g. 3"
              />
            </div>
            <div className="hm-form-field">
              <label>Experience Max (yrs)</label>
              <input
                type="number"
                min="0"
                name="expMax"
                value={form.expMax}
                onChange={handleChange}
                placeholder="e.g. 6"
              />
            </div>
            <div className="hm-form-field">
              <label>Work Location</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Bangalore"
              />
            </div>
          </div>

          <div className="hm-form-field">
            <label>Skill Cluster</label>
            <input
              name="skillCluster"
              value={form.skillCluster}
              onChange={handleChange}
              placeholder="e.g. Frontend Engineering"
            />
          </div>

          <div className="hm-form-field">
            <label>Skills (comma separated)</label>
            <input
              name="skills"
              value={form.skills}
              onChange={handleChange}
              placeholder="e.g. React, Redux, TypeScript, Jest"
            />
          </div>

          <div className="hm-form-field">
            <label>Job Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              placeholder="Describe the role, responsibilities and requirements..."
            />
          </div>

          <div className="hm-modal-actions">
            <button type="button" className="hm-btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="hm-btn-primary">
              Post Job
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJobModal;
