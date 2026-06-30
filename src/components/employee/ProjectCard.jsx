import React from "react";

const ManagerIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5a6473" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const ProjectCard = ({ project, selected, onSelect, onApply, applied }) => {
  return (
    <div
      className={`hm-card${selected ? " hm-card-selected" : ""}`}
      onClick={() => onSelect && onSelect(project)}
    >
      <div className="hm-card-avatar" style={{ backgroundColor: project.color }}>
        {project.initials}
      </div>

      <div className="hm-card-body">
        <div className="hm-card-top">
          <h4>{project.client}</h4>
          <span className="hm-avail hm-avail-green">
            {project.vacancies} {project.vacancies === 1 ? "Opening" : "Openings"}
          </span>
          <span className="emp-posted">Posted {project.postedDays}d ago</span>
        </div>

        <p className="hm-card-meta">
          {project.title} · {project.grade} · {project.experienceRequired} ·{" "}
          {project.location}
        </p>

        <p className="hm-card-project emp-manager">
          <ManagerIcon />
          Hiring Manager: <strong>{project.manager}</strong>
        </p>

        <div className="hm-card-skills">
          {project.skills.map((skill) => (
            <span className="hm-skill" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="hm-card-actions emp-card-actions">
        <button
          type="button"
          className={`emp-apply-btn${applied ? " emp-applied" : ""}`}
          disabled={applied}
          onClick={(e) => {
            e.stopPropagation();
            onApply && onApply(project);
          }}
        >
          {applied ? "Applied" : "Apply"}
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
