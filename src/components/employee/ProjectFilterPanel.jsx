import React from "react";
import { PROJECT_FILTER_OPTIONS } from "../../Services/projectService";

const FILTER_FIELDS = [
  { key: "primarySkill", label: "Primary Skill" },
  { key: "grade", label: "Grade" },
  { key: "experience", label: "Experience" },
  { key: "location", label: "Location" },
  { key: "domain", label: "Domain" },
];

const ProjectFilterPanel = ({ draft, onChange, onApply, onReset }) => {
  return (
    <aside className="hm-filters">
      <div className="hm-filters-head">
        <h3>Filters</h3>
        <button type="button" className="hm-reset-link" onClick={onReset}>
          Clear
        </button>
      </div>

      {FILTER_FIELDS.map((field) => (
        <div className="hm-filter-group" key={field.key}>
          <label>{field.label}</label>
          <div className="hm-select-wrap">
            <select
              value={draft[field.key]}
              onChange={(e) => onChange(field.key, e.target.value)}
            >
              {PROJECT_FILTER_OPTIONS[field.key].map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      ))}

      <button type="button" className="hm-apply-btn" onClick={onApply}>
        Apply Filter
      </button>
    </aside>
  );
};

export default ProjectFilterPanel;
