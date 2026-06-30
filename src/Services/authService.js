// Dummy users for local authentication.
// Two roles: "employee" and "hiringManager".
// Use these credentials on the Login page to be redirected to the
// matching dashboard.
export const DUMMY_USERS = [
  {
    id: 1,
    fullName: "Aarav Sharma",
    email: "employee1@test.com",
    password: "password123",
    role: "employee",
  },
  {
    id: 2,
    fullName: "Priya Verma",
    email: "employee2@test.com",
    password: "password123",
    role: "employee",
  },
  {
    id: 3,
    fullName: "Rahul Mehta",
    email: "employee3@test.com",
    password: "password123",
    role: "employee",
  },
  {
    id: 4,
    fullName: "Neha Kapoor",
    email: "manager1@test.com",
    password: "password123",
    role: "hiringManager",
  },
  {
    id: 5,
    fullName: "Vikram Singh",
    email: "manager2@test.com",
    password: "password123",
    role: "hiringManager",
  },
];

const STORAGE_KEY = "authUser";
const REGISTERED_USERS_KEY = "registeredUsers";

// Read users created via the Sign Up form (persisted in localStorage).
function getRegisteredUsers() {
  try {
    const raw = localStorage.getItem(REGISTERED_USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// Normalize role labels (e.g. "Hiring Manager") into internal role keys.
function normalizeRole(role) {
  return String(role).toLowerCase().includes("manager")
    ? "hiringManager"
    : "employee";
}

// Register a new user from the Sign Up form.
export function register({ fullName, email, password, role, phone, location }) {
  const cleanEmail = String(email).trim().toLowerCase();

  if (!fullName || !cleanEmail || !password) {
    return { success: false, error: "All fields are required" };
  }

  const existsInDummy = DUMMY_USERS.some(
    (u) => u.email.toLowerCase() === cleanEmail
  );
  const registered = getRegisteredUsers();
  const existsInRegistered = registered.some(
    (u) => u.email.toLowerCase() === cleanEmail
  );

  if (existsInDummy || existsInRegistered) {
    return { success: false, error: "An account with this email already exists" };
  }

  const newUser = {
    id: Date.now(),
    fullName,
    email: cleanEmail,
    password,
    role: normalizeRole(role),
    phone: phone || "",
    location: location || "",
  };

  registered.push(newUser);
  localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(registered));

  return { success: true };
}

// Validate credentials against dummy users AND registered users.
export function login(email, password) {
  const cleanEmail = String(email).trim().toLowerCase();
  const allUsers = [...DUMMY_USERS, ...getRegisteredUsers()];

  const match = allUsers.find(
    (u) => u.email.toLowerCase() === cleanEmail && u.password === password
  );

  if (!match) {
    return { success: false, error: "Invalid email or password" };
  }

  const { password: _pw, ...safeUser } = match;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser));
  return { success: true, user: safeUser };
}

export function logout() {
  localStorage.removeItem(STORAGE_KEY);
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  return getCurrentUser() !== null;
}
