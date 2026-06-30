import React, { useState } from "react";

const GRADES = ["P1", "P2", "P3", "P4", "P5"];

const EMPTY_FORM = {
  grade: "",
  skills: "",
  experience: "",
  cv: null,
};

const ApplyModal = ({ project, onClose, onSubmitted }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  // dialog: null | "success" | "error"
  const [dialog, setDialog] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, cv: e.target.files[0] || null });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isMissing =
      !form.grade ||
      !form.skills.trim() ||
      !form.experience.toString().trim() ||
      !form.cv;

    if (isMissing) {
      setDialog("error");
      return;
    }

    setDialog("success");
    if (onSubmitted && project) {
      onSubmitted(project);
    }
  };

  return (
    <div className="hm-modal-overlay" onClick={onClose}>
      <div className="hm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="hm-modal-head">
          <h3>
            Apply{project ? ` — ${project.client}` : ""}
            {project ? <span className="emp-apply-role"> · {project.title}</span> : null}
          </h3>
          <button type="button" className="hm-modal-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <form className="hm-modal-form" onSubmit={handleSubmit}>
          <div className="hm-form-row">
            <div className="hm-form-field">
              <label>Grade *</label>
              <select name="grade" value={form.grade} onChange={handleChange}>
                <option value="">Select grade</option>
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
            <div className="hm-form-field">
              <label>Experience (yrs) *</label>
              <input
                type="number"
                min="0"
                name="experience"
                value={form.experience}
                onChange={handleChange}
                placeholder="e.g. 8"
              />
            </div>
          </div>

          <div className="hm-form-field">
            <label>Skills *</label>
            <input
              name="skills"
              value={form.skills}
              onChange={handleChange}
              placeholder="e.g. React, Node.js, TypeScript"
            />
          </div>

          <div className="hm-form-field">
            <label>Upload CV *</label>
            <input
              type="file"
              name="cv"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="emp-file-input"
            />
            {form.cv && (
              <span className="emp-file-name">Selected: {form.cv.name}</span>
            )}
          </div>

          <div className="hm-modal-actions">
            <button type="button" className="hm-btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="hm-btn-primary">
              Submit Application
            </button>
          </div>
        </form>

        {dialog && (
          <div className="emp-dialog-overlay">
            <div className="emp-dialog">
              {dialog === "success" ? (
                <>
                  <div className="emp-dialog-icon emp-dialog-success">✓</div>
                  <h4>Successfully Submitted</h4>
                  <p>Your application has been submitted successfully.</p>
                  <button
                    type="button"
                    className="hm-btn-primary"
                    onClick={onClose}
                  >
                    Done
                  </button>
                </>
              ) : (
                <>
                  <div className="emp-dialog-icon emp-dialog-error">!</div>
                  <h4>Incomplete Details</h4>
                  <p>Please fill all the details.</p>
                  <button
                    type="button"
                    className="hm-btn-primary"
                    onClick={() => setDialog(null)}
                  >
                    OK
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplyModal;
