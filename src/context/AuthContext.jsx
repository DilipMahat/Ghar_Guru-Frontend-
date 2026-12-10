import { createContext, useContext, useState } from "react";
import { cleanPhone, isEmail } from "../utils/validate";

/*
  DEMO AUTH: accounts are kept in this browser's localStorage so the
  screens work before the backend exists. When the backend is ready, replace
  the bodies of signUp / signIn / signOut with API calls (fetch/axios);
  the pages that use them do not need to change.
*/
const USERS_KEY = "gharguru_users";
const SESSION_KEY = "gharguru_session";

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage blocked: the account just lasts until the page is closed */
  }
};

// Never keep a plain password, even in a demo. (The real backend will use bcrypt.)
async function hashPassword(text) {
  const bytes = new TextEncoder().encode(`gharguru:${text}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

/*
  TEMPORARY demo admin so you can see the admin dashboard before the backend exists.
  Remove this block when the real backend is ready: real admins are created
  in the database by you, never in front-end code.
*/
const DEMO_ADMIN = { email: "admin@gharguru.com", password: "Admin@12345", name: "Gharguru Admin" };

async function ensureDemoAdmin() {
  const users = read(USERS_KEY, []);
  if (users.some((u) => u.role === "admin")) return;
  write(USERS_KEY, [
    ...users,
    {
      id: "admin-demo",
      role: "admin",
      name: DEMO_ADMIN.name,
      email: DEMO_ADMIN.email,
      phone: "",
      passwordHash: await hashPassword(DEMO_ADMIN.password),
    },
  ]);
}

// Accounts made in earlier test rounds may lack some fields: fill the gaps so nothing breaks.
const tidy = (u) => (u ? { role: "student", name: "Student", city: "Itahari, Sunsari", area: "", ...u } : u);

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => tidy(read(SESSION_KEY, null)));

  const startSession = (u) => {
    setUser(u);
    write(SESSION_KEY, u);
  };

  /** Create an account. Returns { ok: true } or { ok: false, error } */
  const signUp = async ({ role, name, email, phone, password, extra = {} }) => {
    const users = read(USERS_KEY, []);
    const e = (email || "").trim().toLowerCase();
    const p = phone ? cleanPhone(phone) : "";

    if (e && users.some((u) => u.email === e)) {
      return { ok: false, error: "An account with this email already exists. Try logging in." };
    }
    if (p && users.some((u) => u.phone === p)) {
      return { ok: false, error: "An account with this phone number already exists. Try logging in." };
    }

    const account = {
      id: Date.now().toString(36),
      role,
      name: name.trim(),
      email: e,
      phone: p,
      ...extra,
      passwordHash: await hashPassword(password),
    };
    write(USERS_KEY, [...users, account]);

    // The student / teacher logs in next (no automatic login after sign-up)
    return { ok: true };
  };

  /** Log in with email or phone + password. Returns { ok: true, user } or { ok: false, error } */
  const login = async (identifier, password) => {
    await ensureDemoAdmin();
    const id = identifier.trim();
    const users = read(USERS_KEY, []);
    const found = isEmail(id)
      ? users.find((u) => u.email === id.toLowerCase())
      : users.find((u) => u.phone && u.phone === cleanPhone(id));

    const hash = await hashPassword(password);
    // same message for "no such account" and "wrong password" (do not reveal which)
    if (!found || found.passwordHash !== hash) {
      return { ok: false, error: "Incorrect email / phone or password." };
    }
    // eslint-disable-next-line no-unused-vars
    const { passwordHash, ...rest } = found;
    const safe = tidy(rest);
    startSession(safe);
    return { ok: true, user: safe };
  };

  const signOut = () => {
    setUser(null);
    write(SESSION_KEY, null);
  };

  return (
    <AuthContext.Provider value={{ user, signUp, login, signIn: startSession, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}