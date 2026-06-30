import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../../Services/authService";
import { getProjects } from "../../Services/projectService";
import ProjectFilterPanel from "../../components/employee/ProjectFilterPanel";
import ProjectCard from "../../components/employee/ProjectCard";
import ApplyModal from "../../components/employee/ApplyModal";
import SearchBar from "../../components/HiringManager/SearchBar";
import ProfileMenu from "../../components/common/ProfileMenu";
import "../hiringManager/hiringManagerDashboard.css";
import "./employeeDashboard.css";

const DEFAULT_FILTERS = {
  primarySkill: "All",
  grade: "All",
  experience: "All",
  location: "All",
  domain: "All",
};

const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();

  // `draft` holds in-progress selections; `applied` is what actually filters.
  const [draft, setDraft] = useState(DEFAULT_FILTERS);
  const [applied, setApplied] = useState(DEFAULT_FILTERS);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(1);
  const [appliedIds, setAppliedIds] = useState([]);
  const [applyProject, setApplyProject] = useState(null);

  const projects = useMemo(
    () => getProjects(applied, search),
    [applied, search]
  );

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleDraftChange = (key, value) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleApplyFilters = () => setApplied(draft);

  const handleReset = () => {
    setDraft(DEFAULT_FILTERS);
    setApplied(DEFAULT_FILTERS);
  };

  const handleApplyToProject = (project) => {
    setApplyProject(project);
  };

  const handleApplicationSubmitted = (project) => {
    setAppliedIds((prev) =>
      prev.includes(project.id) ? prev : [...prev, project.id]
    );
  };

  return (
    <div className="hm-page">
      <header className="hm-topbar">
        <h1>Career Portal</h1>
        <div className="hm-topbar-user">
          <ProfileMenu
            user={user}
            roleLabel="Employee"
            onLogout={handleLogout}
          />
        </div>
      </header>

      <div className="hm-layout">
        <ProjectFilterPanel
          draft={draft}
          onChange={handleDraftChange}
          onApply={handleApplyFilters}
          onReset={handleReset}
        />

        <main className="hm-main">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search open projects"
          />

          <div className="hm-results-head">
            <div>
              <h2>Open Projects</h2>
              <p>Total opportunities {projects.length}</p>
            </div>
          </div>

          {projects.length === 0 ? (
            <div className="hm-empty">
              No open projects match your filters. Try adjusting them.
            </div>
          ) : (
            <div className="hm-card-list">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  selected={selectedId === project.id}
                  applied={appliedIds.includes(project.id)}
                  onSelect={(p) => setSelectedId(p.id)}
                  onApply={handleApplyToProject}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {applyProject && (
        <ApplyModal
          project={applyProject}
          onClose={() => setApplyProject(null)}
          onSubmitted={handleApplicationSubmitted}
        />
      )}
    </div>
  );
};

export default EmployeeDashboard;
