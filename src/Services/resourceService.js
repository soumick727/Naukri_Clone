// Dummy resource pool for the Hiring Manager dashboard.
export const RESOURCES = [
  {
    id: 1,
    name: "Rahul Das",
    initials: "RD",
    color: "#7c83f3",
    title: "Senior UX Designer",
    grade: "P3",
    experience: 9,
    location: "Bangalore",
    availability: "available",
    availabilityText: "Available since 45 Days",
    projectLabel: "Last Project",
    projectName: "P&G PEGA Exit",
    primarySkill: "React",
    domain: "Design",
    skills: ["React", "TypeScript", "GraphQL", "Node.js", "Docker"],
  },
  {
    id: 2,
    name: "Priya Kapoor",
    initials: "PK",
    color: "#7c83f3",
    title: "Senior Java Developer",
    grade: "P5",
    experience: 17,
    location: "Kolkata",
    availability: "partial",
    availabilityText: "Partially Available",
    projectLabel: "Present Project",
    projectName: "Capital Group",
    primarySkill: "Java",
    domain: "Banking",
    skills: ["Java", "Spring Boot", "Kafka", "AWS", "Docker"],
  },
  {
    id: 3,
    name: "Arjun Mehta",
    initials: "AM",
    color: "#5eb0a8",
    title: "Frontend Engineer",
    grade: "P2",
    experience: 5,
    location: "Pune",
    availability: "available",
    availabilityText: "Available since 12 Days",
    projectLabel: "Last Project",
    projectName: "Nike Storefront",
    primarySkill: "React",
    domain: "Retail",
    skills: ["React", "Redux", "TypeScript", "Jest", "Tailwind"],
  },
  {
    id: 4,
    name: "Sneha Iyer",
    initials: "SI",
    color: "#e8975a",
    title: "Data Scientist",
    grade: "P4",
    experience: 11,
    location: "Hyderabad",
    availability: "unavailable",
    availabilityText: "Unavailable",
    projectLabel: "Present Project",
    projectName: "Pfizer Analytics",
    primarySkill: "Python",
    domain: "Healthcare",
    skills: ["Python", "TensorFlow", "Pandas", "SQL", "Spark"],
  },
  {
    id: 5,
    name: "Vikram Singh",
    initials: "VS",
    color: "#9b6dd6",
    title: "DevOps Engineer",
    grade: "P3",
    experience: 8,
    location: "Bangalore",
    availability: "available",
    availabilityText: "Available since 30 Days",
    projectLabel: "Last Project",
    projectName: "AWS Migration",
    primarySkill: "Docker",
    domain: "Cloud",
    skills: ["Docker", "Kubernetes", "Terraform", "AWS", "Jenkins"],
  },
  {
    id: 6,
    name: "Neha Verma",
    initials: "NV",
    color: "#d65d9b",
    title: "Senior QA Engineer",
    grade: "P3",
    experience: 7,
    location: "Chennai",
    availability: "partial",
    availabilityText: "Partially Available",
    projectLabel: "Present Project",
    projectName: "HSBC Testing",
    primarySkill: "Selenium",
    domain: "Banking",
    skills: ["Selenium", "Java", "TestNG", "Cypress", "Postman"],
  },
  {
    id: 7,
    name: "Rohan Gupta",
    initials: "RG",
    color: "#5e8fd6",
    title: "Backend Developer",
    grade: "P2",
    experience: 4,
    location: "Noida",
    availability: "available",
    availabilityText: "Available since 8 Days",
    projectLabel: "Last Project",
    projectName: "Swiggy Orders",
    primarySkill: "Node.js",
    domain: "Food Tech",
    skills: ["Node.js", "Express", "MongoDB", "Redis", "Docker"],
  },
  {
    id: 8,
    name: "Ananya Reddy",
    initials: "AR",
    color: "#6dc98a",
    title: "Cloud Architect",
    grade: "P5",
    experience: 15,
    location: "Hyderabad",
    availability: "available",
    availabilityText: "Available since 60 Days",
    projectLabel: "Last Project",
    projectName: "Azure Landing Zone",
    primarySkill: "Azure",
    domain: "Cloud",
    skills: ["Azure", "Kubernetes", "Terraform", "Python", "Go"],
  },
  {
    id: 9,
    name: "Karthik Nair",
    initials: "KN",
    color: "#e0a93b",
    title: "Mobile Developer",
    grade: "P3",
    experience: 6,
    location: "Kochi",
    availability: "partial",
    availabilityText: "Partially Available",
    projectLabel: "Present Project",
    projectName: "Flipkart App",
    primarySkill: "React Native",
    domain: "Retail",
    skills: ["React Native", "TypeScript", "Firebase", "Redux", "Jest"],
  },
  {
    id: 10,
    name: "Meera Joshi",
    initials: "MJ",
    color: "#c2627a",
    title: "Product Designer",
    grade: "P4",
    experience: 10,
    location: "Mumbai",
    availability: "available",
    availabilityText: "Available since 20 Days",
    projectLabel: "Last Project",
    projectName: "Airbnb Redesign",
    primarySkill: "Figma",
    domain: "Design",
    skills: ["Figma", "Sketch", "Prototyping", "HTML", "CSS"],
  },
  {
    id: 11,
    name: "Aditya Rao",
    initials: "AR",
    color: "#4f9d8c",
    title: "Full Stack Developer",
    grade: "P3",
    experience: 8,
    location: "Pune",
    availability: "available",
    availabilityText: "Available since 15 Days",
    projectLabel: "Last Project",
    projectName: "Tesla Portal",
    primarySkill: "React",
    domain: "Automotive",
    skills: ["React", "Node.js", "PostgreSQL", "GraphQL", "Docker"],
  },
  {
    id: 12,
    name: "Pooja Sharma",
    initials: "PS",
    color: "#8a6dd6",
    title: "Machine Learning Engineer",
    grade: "P4",
    experience: 12,
    location: "Bangalore",
    availability: "unavailable",
    availabilityText: "Unavailable",
    projectLabel: "Present Project",
    projectName: "Google Vision AI",
    primarySkill: "Python",
    domain: "Healthcare",
    skills: ["Python", "PyTorch", "Scikit-learn", "SQL", "Docker"],
  },
];

// Distinct option lists used to populate the filter dropdowns.
export const FILTER_OPTIONS = {
  primarySkill: ["All", ...new Set(RESOURCES.map((r) => r.primarySkill))],
  grade: ["All", ...new Set(RESOURCES.map((r) => r.grade))].sort(),
  experience: ["All", "0-5 yrs", "6-10 yrs", "11-15 yrs", "15+ yrs"],
  location: ["All", ...new Set(RESOURCES.map((r) => r.location))].sort(),
  availability: ["All", "Available", "Partially Available", "Unavailable"],
  domain: ["All", ...new Set(RESOURCES.map((r) => r.domain))].sort(),
};

const CUSTOM_RESOURCES_KEY = "customResources";

const AVATAR_COLORS = [
  "#7c83f3", "#5eb0a8", "#e8975a", "#9b6dd6", "#d65d9b",
  "#5e8fd6", "#6dc98a", "#e0a93b", "#c2627a", "#4f9d8c",
];

// Resources created via the "Add Resource" form (persisted in localStorage).
function getCustomResources() {
  try {
    const raw = localStorage.getItem(CUSTOM_RESOURCES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function buildInitials(name) {
  return String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

// Map a friendly availability label to its internal status + display text.
function resolveAvailability(label, sinceDays) {
  if (label === "Partially Available") {
    return { availability: "partial", availabilityText: "Partially Available" };
  }
  if (label === "Unavailable") {
    return { availability: "unavailable", availabilityText: "Unavailable" };
  }
  const days = sinceDays ? `${sinceDays} Days` : "Today";
  return { availability: "available", availabilityText: `Available since ${days}` };
}

// Create and persist a new resource from the Add Resource form.
export function addResource(form) {
  const name = String(form.name || "").trim();
  const title = String(form.title || "").trim();

  if (!name || !title) {
    return { success: false, error: "Name and Title are required" };
  }

  const skills = String(form.skills || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const { availability, availabilityText } = resolveAvailability(
    form.availability,
    form.availableSince
  );

  const custom = getCustomResources();

  const newResource = {
    id: Date.now(),
    name,
    initials: buildInitials(name),
    color: AVATAR_COLORS[custom.length % AVATAR_COLORS.length],
    title,
    grade: form.grade || "P1",
    experience: Number(form.experience) || 0,
    location: String(form.location || "").trim() || "Remote",
    availability,
    availabilityText,
    projectLabel:
      availability === "available" ? "Last Project" : "Present Project",
    projectName: String(form.projectName || "").trim() || "\u2014",
    primarySkill: String(form.primarySkill || "").trim() || skills[0] || "General",
    domain: String(form.domain || "").trim() || "General",
    skills: skills.length ? skills : ["General"],
  };

  custom.unshift(newResource);
  localStorage.setItem(CUSTOM_RESOURCES_KEY, JSON.stringify(custom));

  return { success: true, resource: newResource };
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
      return years > 15;
    default:
      return true;
  }
}

function matchesAvailability(resource, value) {
  if (value === "All") return true;
  if (value === "Available") return resource.availability === "available";
  if (value === "Partially Available") return resource.availability === "partial";
  if (value === "Unavailable") return resource.availability === "unavailable";
  return true;
}

// Apply the active filters and search term to the resource pool.
export function getResources(filters = {}, search = "") {
  const term = search.trim().toLowerCase();
  const pool = [...getCustomResources(), ...RESOURCES];

  return pool.filter((r) => {
    const f = filters;

    if (f.primarySkill && f.primarySkill !== "All" && r.primarySkill !== f.primarySkill)
      return false;
    if (f.grade && f.grade !== "All" && r.grade !== f.grade) return false;
    if (f.experience && !matchesExperience(r.experience, f.experience)) return false;
    if (f.location && f.location !== "All" && r.location !== f.location) return false;
    if (f.availability && !matchesAvailability(r, f.availability)) return false;
    if (f.domain && f.domain !== "All" && r.domain !== f.domain) return false;

    if (term) {
      const haystack = [
        r.name,
        r.title,
        r.location,
        r.projectName,
        ...r.skills,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(term)) return false;
    }

    return true;
  });
}
