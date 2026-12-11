import { BANK } from "../data/questionBank";
import { CLASS_BANK } from "../data/classBank";
import { GEN, runGenerator } from "../data/generators";
import { bandOf } from "../utils/classes";

/*
  QUESTION SERVICE: the only place the dashboard asks for questions.

  TODAY: questions come from built-in banks and generators (no AI yet):
    - src/data/generators.js  new numeric questions every time (Maths, Science, Physics ...)
    - src/data/classBank.js   hand-written questions for each class
    - src/data/questionBank.js older, easier questions (used only to fill gaps)
  Questions follow the student's CLASS syllabus and are medium to hard.

  LATER: set USE_BACKEND to true. The same function then calls YOUR backend,
  and the backend asks Claude (the AI) to write fresh questions.
  The dashboard code does not change at all.

  The AI key must NEVER be put in front-end code. It lives only on the backend.

  What the backend endpoint must do:
    POST  {API_URL}/api/questions/generate
    body  { subject, classLevel, band, level, count, purpose, difficulty, secondsPerQuestion }
          e.g. { subject: "Mathematics", classLevel: "SEE (Class 9 to 10)", band: "see",
                 level: "Intermediate", count: 10, purpose: "eligibility",
                 difficulty: "intermediate to complex", secondsPerQuestion: 30 }
    reply { questions: [ { id, question, options: [4 strings], answerIndex: 0-3, explanation } ] }
    The AI prompt should say: "Write questions from the Nepal (CDC / NEB) syllabus for this class.
    Each must be solvable in 30 seconds, with one clearly correct answer."
*/
const USE_BACKEND = false;
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Which share of the questions are "hard" (the rest are medium)
const HARD_SHARE = { eligibility: 0.5, monthly: 0.6, practice: 0.5 };
const LEVEL_BONUS = { Beginner: -0.15, Intermediate: 0, Advanced: 0.15 };

// A hand-written item [difficulty, question, options, answer, explanation] -> a question
function fromTuple([difficulty, question, options, answer, explanation], subject, i) {
  const order = shuffle(options.map((_, k) => k));
  return {
    id: `${subject}-${i}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    difficulty,
    question,
    options: order.map((k) => options[k]),
    answerIndex: order.indexOf(answer),
    explanation,
  };
}

// If a subject has nothing for a class, borrow from the nearest sensible place
const ALIAS = {
  Physics: "Science",
  Chemistry: "Science",
  Biology: "Science",
  Economics: "Social Studies",
  Computer: "Computer",
};
const BAND_FALLBACK = { junior: ["junior", "see"], see: ["see"], plus2: ["plus2", "see"] };

function candidatesFor(subject, band) {
  const out = [];
  for (const b of BAND_FALLBACK[band]) {
    for (const name of [subject, ALIAS[subject]].filter(Boolean)) {
      (CLASS_BANK[b]?.[name] || []).forEach((t, i) => out.push(fromTuple(t, subject, i)));
      (GEN[b]?.[name] || []).forEach((gen) => {
        // each generator can give several different questions
        for (let n = 0; n < 3; n++) {
          const q = runGenerator(gen);
          if (q) out.push({ ...q, id: `${subject}-g-${out.length}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` });
        }
      });
    }
    if (out.length >= 14) break; // enough from the best matching class
  }
  return out;
}

/* exported so it can be tested without the loading pause */
export function fromBanks(subject, count, { classLevel, level, purpose }) {
  const band = bandOf(classLevel);

  // remove repeated questions
  const seen = new Set();
  const pool = candidatesFor(subject, band).filter((q) => (seen.has(q.question) ? false : seen.add(q.question)));

  // choose a mix of hard and medium questions
  const share = Math.min(0.8, Math.max(0.2, (HARD_SHARE[purpose] ?? 0.5) + (LEVEL_BONUS[level] ?? 0)));
  const wantHard = Math.round(count * share);
  const hard = shuffle(pool.filter((q) => q.difficulty >= 2));
  const medium = shuffle(pool.filter((q) => q.difficulty < 2));

  let picked = [...hard.slice(0, wantHard), ...medium.slice(0, count - wantHard)];
  if (picked.length < count) {
    const rest = shuffle(pool.filter((q) => !picked.includes(q)));
    picked = [...picked, ...rest.slice(0, count - picked.length)];
  }

  // still short? fill from the older general bank, hardest first
  if (picked.length < count) {
    const old = [...(BANK[subject] || [])].sort((a, b) => b[0] - a[0] + (Math.random() - 0.5));
    for (const t of old) {
      if (picked.length >= count) break;
      if (!seen.has(t[1])) picked.push(fromTuple(t, subject, picked.length));
    }
  }
  return shuffle(picked).slice(0, count);
}

export async function generateQuestions({ subject, classLevel, level, count = 10, purpose = "practice" }) {
  if (USE_BACKEND) {
    const res = await fetch(`${API_URL}/api/questions/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subject,
        classLevel,
        band: bandOf(classLevel),
        level,
        count,
        purpose,
        difficulty: "intermediate to complex",
        secondsPerQuestion: 30,
      }),
    });
    if (!res.ok) throw new Error("Could not generate questions. Please try again.");
    const data = await res.json();
    return data.questions;
  }

  await new Promise((r) => setTimeout(r, 900)); // small pause so you can see the loading screen
  const questions = fromBanks(subject, count, { classLevel, level, purpose });
  if (questions.length === 0) throw new Error(`No questions available for ${subject} yet.`);
  return questions;
}
