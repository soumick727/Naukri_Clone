import React from "react";

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5a6473" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5a6473" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const availabilityClass = (status) => {
  if (status === "available") return "hm-avail hm-avail-green";
  if (status === "partial") return "hm-avail hm-avail-amber";
  return "hm-avail hm-avail-red";
};

const ResourceCard = ({ resource, selected, onSelect, onDownload, onShare }) => {
  return (
    <div
      className={`hm-card${selected ? " hm-card-selected" : ""}`}
      onClick={() => onSelect && onSelect(resource)}
    >
      <div className="hm-card-avatar" style={{ backgroundColor: resource.color }}>
        {resource.initials}
      </div>

      <div className="hm-card-body">
        <div className="hm-card-top">
          <h4>{resource.name}</h4>
          <span className={availabilityClass(resource.availability)}>
            {resource.availability === "available" ? (
              <>
                Available since{" "}
                <strong>
                  {resource.availabilityText.replace("Available since ", "")}
                </strong>
              </>
            ) : (
              resource.availabilityText
            )}
          </span>
        </div>

        <p className="hm-card-meta">
          {resource.title} · {resource.grade} · {resource.experience} yrs ·{" "}
          {resource.location}
        </p>

        <p className="hm-card-project">
          {resource.projectLabel}: <strong>{resource.projectName}</strong>
        </p>

        <div className="hm-card-skills">
          {resource.skills.map((skill) => (
            <span className="hm-skill" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="hm-card-actions">
        <button
          type="button"
          className="hm-icon-btn"
          title="Download profile"
          onClick={(e) => {
            e.stopPropagation();
            onDownload && onDownload(resource);
          }}
        >
          <DownloadIcon />
        </button>
        <button
          type="button"
          className="hm-icon-btn"
          title="Share profile"
          onClick={(e) => {
            e.stopPropagation();
            onShare && onShare(resource);
          }}
        >
          <SendIcon />
        </button>
      </div>
    </div>
  );
};

export default ResourceCard;
