import { CITY } from "../data/locations";

/*
  TEACHER SERVICE: finds tutors for a student.
  TODAY: reads the teachers who signed up in this browser (demo storage).
  LATER:  replace the body with
    fetch(`${API_URL}/api/teachers/recommended?subjects=...&area=...`)
*/
const USERS_KEY = "gharguru_users";

const readUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
};

/** Teachers who teach any of the student's subjects, nearest first. */
export function recommendTeachers({ subjects, area }) {
  const wanted = new Set(subjects);

  return readUsers()
    .filter((u) => u.role === "teacher")
    .map((t) => {
      const matching = (t.subjects || []).filter((s) => wanted.has(s));
      const near =
        !!area &&
        (t.area === area || (t.teachAreas || []).includes(area) || (t.teachAreas || []).includes("Anywhere in Itahari"));
      return { ...t, matching, near };
    })
    .filter((t) => t.matching.length > 0)
    .sort(
      (a, b) =>
        Number(b.near) - Number(a.near) ||
        b.matching.length - a.matching.length ||
        Number(!!b.verified) - Number(!!a.verified) ||
        a.fee - b.fee
    )
    .slice(0, 6);
}

export const AREA_LABEL = CITY;
