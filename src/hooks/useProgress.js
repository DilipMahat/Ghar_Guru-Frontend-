import { useState } from "react";
import { ENFORCE_MONTHLY_LIMIT, monthKey } from "../utils/levels";

/*
  Keeps one student's subjects, test results and levels.
  TODAY: saved in this browser (localStorage).
  LATER: replace read/write with calls to your backend, the dashboard stays the same.

  Shape: { subjects: ["Mathematics"], results: [ { id, subject, type, score, total, level, date } ],
          requests: [ { teacherId, subject, date } ] }
    type  = "eligibility" | "monthly" | "practice"
    level = skill level number AFTER that test (0 Beginner, 1 Intermediate, 2 Advanced)
*/
const read = (key) => {
  try {
    return { subjects: [], results: [], requests: [], ...(JSON.parse(localStorage.getItem(key)) || {}) };
  } catch {
    return { subjects: [], results: [], requests: [] };
  }
};

export function useProgress(userId) {
  const key = `gharguru_progress_${userId}`;
  const [data, setData] = useState(() => read(key));

  const save = (next) => {
    setData(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* storage blocked: progress lasts until the page closes */
    }
  };

  const toggleSubject = (subject) =>
    save({
      ...data,
      subjects: data.subjects.includes(subject)
        ? data.subjects.filter((s) => s !== subject)
        : [...data.subjects, subject],
    });

  // saves all results of one test session in one go
  const addResults = (list) =>
    save({
      ...data,
      results: [
        ...data.results,
        ...list.map((r, i) => ({ id: `${Date.now().toString(36)}${i}`, date: new Date().toISOString(), ...r })),
      ],
    });

  // RULE: a student must take the eligibility test in a subject before booking a tutor for it
  const requestSubjectFor = (teacherSubjects) => teacherSubjects.find((s) => hasEligibility(s)) || null;

  const hasRequested = (teacherId) => data.requests.some((r) => r.teacherId === teacherId);

  const addRequest = (teacherId, subject) => {
    if (!hasEligibility(subject) || hasRequested(teacherId)) return; // the rule is checked here too
    save({ ...data, requests: [...data.requests, { teacherId, subject, date: new Date().toISOString() }] });
  };

  const resultsFor = (subject) => data.results.filter((r) => r.subject === subject);

  // current level = level after the latest test that sets a level
  const levelOf = (subject) => {
    const scored = resultsFor(subject).filter((r) => r.type !== "practice");
    return scored.length ? scored[scored.length - 1].level : null;
  };

  const hasEligibility = (subject) => resultsFor(subject).some((r) => r.type === "eligibility");

  const monthlyDone = (subject) =>
    resultsFor(subject).some((r) => r.type !== "practice" && monthKey(new Date(r.date)) === monthKey());

  const canTakeMonthly = (subject) => hasEligibility(subject) && (!ENFORCE_MONTHLY_LIMIT || !monthlyDone(subject));

  return { data, toggleSubject, addResults, resultsFor, levelOf, hasEligibility, canTakeMonthly, requestSubjectFor, hasRequested, addRequest };
}
