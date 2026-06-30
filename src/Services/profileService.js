// Extended user profile data (Naukri-style) layered on top of the auth user.
// The auth user only stores { id, fullName, email, role }. Any additional
// profile information the user edits is persisted here, keyed by email.
import { getCurrentUser } from "./authService";

const PROFILE_KEY = "userProfiles";
const PREFS_KEY = "userPreferences";

function readStore(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Sensible defaults so a brand-new account still looks complete in a demo.
function defaultProfile(user) {
  const isManager = user?.role === "hiringManager";
  return {
    fullName: user?.fullName || "Guest User",
    email: user?.email || "",
    role: user?.role || "employee",
    headline: isManager
      ? "Hiring Manager · Talent Acquisition"
      : "Software Engineer",
    phone: user?.phone || "+91 98765 43210",
    location: user?.location || "Bengaluru, India",
    experienceYears: isManager ? 9 : 4,
    grade: isManager ? "M3" : "P3",
    about: isManager
      ? "Experienced hiring manager focused on connecting the right talent with the right opportunities across engineering teams."
      : "Passionate software engineer who enjoys building reliable, user-friendly products and continuously learning new technologies.",
    skills: isManager
      ? ["Talent Sourcing", "Interviewing", "Team Building", "Stakeholder Management"]
      : ["React", "JavaScript", "Node.js", "REST APIs", "Git"],
    department: isManager ? "Engineering Hiring" : "Product Engineering",
    company: "Career Portal Pvt. Ltd.",
    education: {
      degree: "B.Tech, Computer Science",
      institution: "Indian Institute of Technology",
      year: "2017",
    },
    languages: ["English", "Hindi"],
    availability: "Available",
  };
}

export function getProfile() {
  const user = getCurrentUser();
  const store = readStore(PROFILE_KEY);
  const saved = user?.email ? store[user.email] : null;
  return { ...defaultProfile(user), ...(saved || {}) };
}

export function saveProfile(data) {
  const user = getCurrentUser();
  if (!user?.email) return { success: false, error: "Not signed in" };
  const store = readStore(PROFILE_KEY);
  store[user.email] = { ...store[user.email], ...data };
  writeStore(PROFILE_KEY, store);
  return { success: true, profile: getProfile() };
}

// Profile completion percentage based on key fields being filled in.
export function getProfileCompletion(profile) {
  const p = profile || getProfile();
  const checks = [
    p.fullName,
    p.headline,
    p.phone,
    p.location,
    p.about,
    p.skills && p.skills.length > 0,
    p.education && p.education.degree,
    p.experienceYears,
  ];
  const done = checks.filter(Boolean).length;
  return Math.round((done / checks.length) * 100);
}

/* ---- Preferences (notifications, privacy) ---- */
function defaultPreferences() {
  return {
    notifyJobAlerts: true,
    notifyApplicationUpdates: true,
    notifyMessages: true,
    notifyPromotions: false,
    notifyEmail: true,
    notifySms: false,
    profileVisible: true,
    showContactInfo: false,
    twoFactor: false,
    activeSessionsAlert: true,
  };
}

export function getPreferences() {
  const user = getCurrentUser();
  const store = readStore(PREFS_KEY);
  const saved = user?.email ? store[user.email] : null;
  return { ...defaultPreferences(), ...(saved || {}) };
}

export function savePreferences(data) {
  const user = getCurrentUser();
  if (!user?.email) return { success: false };
  const store = readStore(PREFS_KEY);
  store[user.email] = { ...store[user.email], ...data };
  writeStore(PREFS_KEY, store);
  return { success: true, preferences: getPreferences() };
}
