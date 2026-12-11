/* Skill levels and the rules that move a student up or down */

export const LEVELS = ["Beginner", "Intermediate", "Advanced"];

/*
  While you are building and showing the project, keep this false so you can
  take the monthly test again and again and see the level change.
  Set it to true when you want the real rule: one monthly test per subject per month.
*/
export const ENFORCE_MONTHLY_LIMIT = false;

// First (eligibility) test: score -> starting level
export function levelFromScore(ratio) {
  if (ratio < 0.4) return 0; // Beginner
  if (ratio < 0.75) return 1; // Intermediate
  return 2; // Advanced
}

// Monthly test: good score moves up, poor score moves down, otherwise stays
export function adjustLevel(levelIndex, ratio) {
  if (ratio >= 0.8) return Math.min(LEVELS.length - 1, levelIndex + 1);
  if (ratio <= 0.34) return Math.max(0, levelIndex - 1);
  return levelIndex;
}

/* Seconds allowed for each question. When time runs out the question counts as wrong and the test moves on. */
export const TIME_PER_QUESTION = 30;

/* How many questions each kind of test has (per subject) */
export const QUESTION_COUNT = { eligibility: 10, monthly: 10, practice: 5 };

export const monthKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}`;

export const LEVEL_STYLE = [
  "bg-amber-400/15 text-amber-200 ring-amber-300/30",
  "bg-sky-400/15 text-sky-200 ring-sky-300/30",
  "bg-emerald-400/15 text-emerald-200 ring-emerald-300/30",
];
