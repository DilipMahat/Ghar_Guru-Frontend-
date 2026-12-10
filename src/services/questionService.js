import { BANK } from "../data/questionBank";

/*
  QUESTION SERVICE: the only place the dashboard asks for questions.

  TODAY: questions come from a small built-in bank (no AI yet).
  LATER: set USE_BACKEND to true. The same function then calls YOUR backend,
  and the backend asks Claude (the AI) to write fresh questions.
  The dashboard code does not change at all.

  The AI key must NEVER be put in front-end code. It lives only on the backend.

  What the backend endpoint must do:
    POST  {API_URL}/api/questions/generate
    body  { subject: "Mathematics", level: "Intermediate", count: 6, purpose: "eligibility" | "monthly" | "practice" }
    reply { questions: [ { id, question, options: [4 strings], answerIndex: 0-3, explanation } ] }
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

// Built-in bank -> questions in the same shape the backend will return
function fromBank(subject, count) {
  const items = BANK[subject] || [];
  return shuffle(items)
    .slice(0, count)
    .map(([, question, options, answer, explanation], i) => {
      const order = shuffle(options.map((_, k) => k)); // shuffle the options
      return {
        id: `${subject}-${i}-${Date.now()}`,
        question,
        options: order.map((k) => options[k]),
        answerIndex: order.indexOf(answer),
        explanation,
      };
    });
}

export async function generateQuestions({ subject, level, count = 6, purpose = "practice" }) {
  if (USE_BACKEND) {
    const res = await fetch(`${API_URL}/api/questions/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, level, count, purpose }),
    });
    if (!res.ok) throw new Error("Could not generate questions. Please try again.");
    const data = await res.json();
    return data.questions;
  }

  await new Promise((r) => setTimeout(r, 900)); // small pause so you can see the loading screen
  const questions = fromBank(subject, count);
  if (questions.length === 0) throw new Error(`No questions available for ${subject} yet.`);
  return questions;
}
