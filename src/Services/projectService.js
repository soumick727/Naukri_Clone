// Open project opportunities shown on the Employee dashboard.
// Each project is an open vacancy a employee can apply to.
export const PROJECTS = [
  {
    id: 1,
    client: "Capital Group",
    initials: "CG",
    color: "#7c83f3",
    title: "Senior Java Developer",
    primarySkill: "Java",
    grade: "P5",
    experienceRequired: "15+ yrs",
    location: "Kolkata",
    domain: "Banking",
    manager: "Priya Kapoor",
    vacancies: 3,
    postedDays: 5,
    skills: ["Java", "Spring Boot", "Kafka", "AWS", "Docker"],
  },
  {
    id: 2,
    client: "Nike",
    initials: "NK",
    color: "#5eb0a8",
    title: "Frontend Engineer",
    primarySkill: "React",
    grade: "P2",
    experienceRequired: "4+ yrs",
    location: "Pune",
    domain: "Retail",
    manager: "Arjun Mehta",
    vacancies: 5,
    postedDays: 2,
    skills: ["React", "Redux", "TypeScript", "Jest", "Tailwind"],
  },
  {
    id: 3,
    client: "Pfizer",
    initials: "PF",
    color: "#e8975a",
    title: "Data Scientist",
    primarySkill: "Python",
    grade: "P4",
    experienceRequired: "10+ yrs",
    location: "Hyderabad",
    domain: "Healthcare",
    manager: "Sneha Iyer",
    vacancies: 2,
    postedDays: 8,
    skills: ["Python", "TensorFlow", "Pandas", "SQL", "Spark"],
  },
  {
    id: 4,
    client: "HSBC",
    initials: "HS",
    color: "#9b6dd6",
    title: "DevOps Engineer",
    primarySkill: "Docker",
    grade: "P3",
    experienceRequired: "7+ yrs",
    location: "Bangalore",
    domain: "Banking",
    manager: "Vikram Singh",
    vacancies: 4,
    postedDays: 1,
    skills: ["Docker", "Kubernetes", "Terraform", "AWS", "Jenkins"],
  },
  {
    id: 5,
    client: "Swiggy",
    initials: "SW",
    color: "#d65d9b",
    title: "Backend Developer",
    primarySkill: "Node.js",
    grade: "P2",
    experienceRequired: "3+ yrs",
    location: "Noida",
    domain: "Food Tech",
    manager: "Rohan Gupta",
    vacancies: 6,
    postedDays: 3,
    skills: ["Node.js", "Express", "MongoDB", "Redis", "Docker"],
  },
  {
    id: 6,
    client: "Airbnb",
    initials: "AB",
    color: "#5e8fd6",
    title: "Product Designer",
    primarySkill: "Figma",
    grade: "P4",
    experienceRequired: "9+ yrs",
    location: "Mumbai",
    domain: "Design",
    manager: "Meera Joshi",
    vacancies: 2,
    postedDays: 6,
    skills: ["Figma", "Sketch", "Prototyping", "HTML", "CSS"],
  },
  {
    id: 7,
    client: "Tesla",
    initials: "TS",
    color: "#6dc98a",
    title: "Full Stack Developer",
    primarySkill: "React",
    grade: "P3",
    experienceRequired: "8+ yrs",
    location: "Pune",
    domain: "Automotive",
    manager: "Aditya Rao",
    vacancies: 4,
    postedDays: 4,
    skills: ["React", "Node.js", "PostgreSQL", "GraphQL", "Docker"],
  },
  {
    id: 8,
    client: "Flipkart",
    initials: "FK",
    color: "#e0a93b",
    title: "Mobile Developer",
    primarySkill: "React Native",
    grade: "P3",
    experienceRequired: "6+ yrs",
    location: "Bangalore",
    domain: "Retail",
    manager: "Karthik Nair",
    vacancies: 3,
    postedDays: 7,
    skills: ["React Native", "TypeScript", "Firebase", "Redux", "Jest"],
  },
  {
    id: 9,
    client: "Google",
    initials: "GG",
    color: "#8a6dd6",
    title: "Machine Learning Engineer",
    primarySkill: "Python",
    grade: "P4",
    experienceRequired: "12+ yrs",
    location: "Hyderabad",
    domain: "Healthcare",
    manager: "Pooja Sharma",
    vacancies: 2,
    postedDays: 9,
    skills: ["Python", "PyTorch", "Scikit-learn", "SQL", "Docker"],
  },
  {
    id: 10,
    client: "Microsoft",
    initials: "MS",
    color: "#4f9d8c",
    title: "Cloud Architect",
    primarySkill: "Azure",
    grade: "P5",
    experienceRequired: "15+ yrs",
    location: "Bangalore",
    domain: "Cloud",
    manager: "Ananya Reddy",
    vacancies: 1,
    postedDays: 10,
    skills: ["Azure", "Kubernetes", "Terraform", "Python", "Go"],
  },
];

// Distinct option lists used to populate the filter dropdowns (no availability).
export const PROJECT_FILTER_OPTIONS = {
  primarySkill: ["All", ...new Set(PROJECTS.map((p) => p.primarySkill))],
  grade: ["All", ...new Set(PROJECTS.map((p) => p.grade))].sort(),
  experience: ["All", "0-5 yrs", "6-10 yrs", "11-15 yrs", "15+ yrs"],
  location: ["All", ...new Set(PROJECTS.map((p) => p.location))].sort(),
  domain: ["All", ...new Set(PROJECTS.map((p) => p.domain))].sort(),
};

const CUSTOM_PROJECTS_KEY = "customProjects";
const CARD_COLORS = ["#7c83f3", "#5eb0a8", "#e8975a", "#9b6dd6", "#d65d9b", "#5e8fd6"];

function getCustomProjects() {
  try {
    const raw = localStorage.getItem(CUSTOM_PROJECTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function getInitials(name) {
  if (!name) return "JB";
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] || "") + (parts[1]?.[0] || "")).toUpperCase();
}

// Create and persist a new job posted by a hiring manager. The job appears
// for employees on their dashboard.
export function addProject(form) {
  if (!form.title?.trim()) {
    return { success: false, error: "Job Title is required." };
  }
  if (!form.initiator?.trim()) {
    return { success: false, error: "Initiator name is required." };
  }

  const custom = getCustomProjects();
  const skillCluster = (form.skillCluster || "").trim() || "General";
  const min = String(form.expMin || "").trim();
  const max = String(form.expMax || "").trim();
  let experienceRequired = "0+ yrs";
  if (min && max) experienceRequired = `${min}-${max} yrs`;
  else if (min) experienceRequired = `${min}+ yrs`;
  else if (max) experienceRequired = `0-${max} yrs`;
  const initiator = form.initiator.trim();
  const postingDate = form.postingDate || new Date().toISOString().slice(0, 10);
  const newProject = {
    id: Date.now(),
    client: skillCluster,
    initials: getInitials(initiator),
    color: CARD_COLORS[Math.floor(Math.random() * CARD_COLORS.length)],
    title: form.title.trim(),
    primarySkill: skillCluster,
    skillCluster,
    grade: form.grade || "P3",
    experienceRequired,
    location: (form.location || "").trim() || "Remote",
    domain: skillCluster,
    manager: initiator,
    initiator,
    postingDate,
    description: (form.description || "").trim(),
    vacancies: 1,
    postedDays: 0,
    skills: (form.skills || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  };

  custom.unshift(newProject);
  localStorage.setItem(CUSTOM_PROJECTS_KEY, JSON.stringify(custom));
  return { success: true, project: newProject };
}

function experienceYears(experienceRequired) {
  // "8+ yrs" -> 8
  return parseInt(String(experienceRequired), 10) || 0;
}

function matchesExperience(years, range) {
  switch (range) {
    case "0-5 yrs":
      return years <= 5;
    case "6-10 yrs":
      return years >= 6 && years <= 10;
    case "11-15 yrs":
      return years >= 11 && years <= 15;
    case "15+ yrs":
      return years >= 15;
    default:
      return true;
  }
}

// Apply the active filters and search term to the project pool.
export function getProjects(filters = {}, search = "") {
  const term = search.trim().toLowerCase();
  const pool = [...getCustomProjects(), ...PROJECTS];

  return pool.filter((p) => {
    const f = filters;

    if (f.primarySkill && f.primarySkill !== "All" && p.primarySkill !== f.primarySkill)
      return false;
    if (f.grade && f.grade !== "All" && p.grade !== f.grade) return false;
    if (
      f.experience &&
      !matchesExperience(experienceYears(p.experienceRequired), f.experience)
    )
      return false;
    if (f.location && f.location !== "All" && p.location !== f.location) return false;
    if (f.domain && f.domain !== "All" && p.domain !== f.domain) return false;

    if (term) {
      const haystack = [
        p.client,
        p.title,
        p.location,
        p.manager,
        ...p.skills,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(term)) return false;
    }

    return true;
  });
}
