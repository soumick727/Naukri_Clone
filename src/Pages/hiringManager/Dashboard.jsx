import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../../Services/authService";
import { getResources, addResource } from "../../Services/resourceService";
import FilterPanel from "../../components/HiringManager/FilterPanel";
import SearchBar from "../../components/HiringManager/SearchBar";
import ResourceCard from "../../components/HiringManager/ResourceCard";
import AddResourceModal from "../../components/HiringManager/AddResourceModal";
import PostJobModal from "../../components/HiringManager/PostJobModal";
import ProfileMenu from "../../components/common/ProfileMenu";
import { addProject } from "../../Services/projectService";
import "./hiringManagerDashboard.css";
import jsPDF from "jspdf";

const DEFAULT_FILTERS = {
  primarySkill: "All",
  grade: "All",
  experience: "All",
  location: "All",
  availability: "All",
  domain: "All",
};

const HiringManagerDashboard = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();

  // `draft` holds in-progress selections; `applied` is what actually filters.
  const [draft, setDraft] = useState(DEFAULT_FILTERS);
  const [applied, setApplied] = useState(DEFAULT_FILTERS);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showJobModal, setShowJobModal] = useState(false);
  const [jobPostedMsg, setJobPostedMsg] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const resources = useMemo(
    () => getResources(applied, search),
    // refreshKey forces re-read after a new resource is added
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [applied, search, refreshKey]
  );

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleDraftChange = (key, value) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleApply = () => setApplied(draft);

  const handleReset = () => {
    setDraft(DEFAULT_FILTERS);
    setApplied(DEFAULT_FILTERS);
  };

  const handleSaveResource = (form) => {
    const result = addResource(form);
    if (result.success) {
      setShowAddModal(false);
      setApplied(DEFAULT_FILTERS);
      setDraft(DEFAULT_FILTERS);
      setSearch("");
      setSelectedId(result.resource.id);
      setRefreshKey((k) => k + 1);
    }
    return result;
  };

  const handlePostJob = (form) => {
    const result = addProject({ ...form, manager: user ? user.fullName : "" });
    if (result.success) {
      setShowJobModal(false);
      setJobPostedMsg(`"${result.project.title}" has been posted and is now visible to employees.`);
      setTimeout(() => setJobPostedMsg(""), 4000);
    }
    return result;
  };

  const handleDownload = (resource) => {
        const doc = new jsPDF();
 
        // ==========================
        // HEADER
        // ==========================
        doc.setFillColor(25, 47, 89);
        doc.rect(0, 0, 210, 40, "F");
 
        // Initials Circle
        doc.setFillColor(255, 102, 102);
        doc.circle(25, 20, 10, "F");
 
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text(resource.initials || "NA", 20, 22);
 
        // Name & Role
        doc.setFontSize(20);
        doc.text(resource.name, 45, 18);
 
        doc.setFontSize(11);
        doc.setFont("helvetica", "normal");
        doc.text(resource.title, 45, 28);
 
        // ==========================
        // PROFILE SUMMARY SECTION
        // ==========================
        let y = 55;
 
        doc.setTextColor(0, 0, 0);
 
        doc.setFontSize(15);
        doc.setFont("helvetica", "bold");
        doc.text("Profile Overview", 20, y);
 
        y += 8;
 
        doc.setDrawColor(220, 220, 220);
        doc.line(20, y, 190, y);
 
        y += 12;
 
        const details = [
          ["Experience", `${resource.experience} Years`],
          ["Location", resource.location],
          ["Grade", resource.grade],
          ["Availability", resource.availabilityText],
          ["Project", resource.projectName],
        ];
 
        details.forEach(([label, value]) => {
          doc.setFont("helvetica", "bold");
          doc.text(`${label}:`, 20, y);
 
          doc.setFont("helvetica", "normal");
          doc.text(String(value || "-"), 60, y);
 
          y += 10;
        });
 
        // ==========================
        // SKILLS SECTION
        // ==========================
        y += 5;
 
        doc.setFontSize(15);
        doc.setFont("helvetica", "bold");
        doc.text("Technical Skills", 20, y);
 
        y += 10;
 
        let x = 20;
 
        resource.skills.forEach((skill) => {
          const width = doc.getTextWidth(skill) + 12;
 
          if (x + width > 180) {
            x = 20;
            y += 12;
          }
 
          doc.setFillColor(235, 240, 255);
          doc.roundedRect(x, y - 6, width, 8, 2, 2, "F");
 
          doc.setTextColor(33, 33, 33);
          doc.setFontSize(10);
          doc.text(skill, x + 6, y);
 
          x += width + 5;
        });
 
        // ==========================
        // PROFESSIONAL SUMMARY
        // ==========================
        y += 20;
 
        doc.setFontSize(15);
        doc.setFont("helvetica", "bold");
        doc.text("Professional Summary", 20, y);
 
        y += 10;
 
        doc.setFontSize(11);
        doc.setFont("helvetica", "normal");
 
        const summary =
          `${resource.name} is a ${resource.title} with ${resource.experience} years of experience based in ${resource.location}. ` +
          `Experienced in ${resource.skills.join(", ")} and has been involved in project '${resource.projectName}'.`;
 
        const wrappedText = doc.splitTextToSize(summary, 165);
 
        doc.text(wrappedText, 20, y);
 
        // ==========================
        // FOOTER
        // ==========================
        doc.setFillColor(245, 245, 245);
        doc.rect(0, 285, 210, 12, "F");
 
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        doc.text(
          "Generated by Career Portal | Talent Marketplace",
          60,
          292
        );
 
        // ==========================
        // DOWNLOAD
        // ==========================
        doc.save(`${resource.name}-Profile.pdf`);
      };

  return (
    <div className="hm-page">
      <header className="hm-topbar">
        <h1>Career Portal</h1>
        <div className="hm-topbar-user">
          <ProfileMenu
            user={user}
            roleLabel="Hiring Manager"
            onLogout={handleLogout}
          />
        </div>
      </header>

      <div className="hm-layout">
        <FilterPanel
          draft={draft}
          onChange={handleDraftChange}
          onApply={handleApply}
          onReset={handleReset}
        />

        <main className="hm-main">
          <SearchBar value={search} onChange={setSearch} />

          <div className="hm-results-head">
            <div>
              <h2>Resource</h2>
              <p>Total resources {resources.length}</p>
            </div>
            <div className="hm-head-actions">
              <button
                type="button"
                className="hm-post-btn"
                onClick={() => setShowJobModal(true)}
              >
                + Post a Job
              </button>
              <button
                type="button"
                className="hm-add-btn"
                onClick={() => setShowAddModal(true)}
              >
                + Add Resource
              </button>
            </div>
          </div>

          {jobPostedMsg && <div className="hm-job-toast">{jobPostedMsg}</div>}

          {resources.length === 0 ? (
            <div className="hm-empty">
              No resources match your filters. Try adjusting them.
            </div>
          ) : (
            <div className="hm-card-list">
              {resources.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  selected={selectedId === resource.id}
                  onSelect={(r) => setSelectedId(r.id)}
                  onDownload={handleDownload}
                  onShare={() => {}}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {showAddModal && (
        <AddResourceModal
          onClose={() => setShowAddModal(false)}
          onSave={handleSaveResource}
        />
      )}

      {showJobModal && (
        <PostJobModal
          onClose={() => setShowJobModal(false)}
          onSave={handlePostJob}
          defaultInitiator={user ? user.fullName : ""}
        />
      )}
    </div>
  );
};

export default HiringManagerDashboard;
