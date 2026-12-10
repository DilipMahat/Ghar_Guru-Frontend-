/*
  Password helpers (kept simple on purpose).

  To be accepted a password needs only:
    - at least 8 characters
    - at least one letter
    - at least one number
  Symbols (@ # !), capital letters and extra length are welcome and make the
  strength bar go up, but they are NOT required.
  So  excellence@@@11  is accepted (and shows as Strong).
*/

const COMMON = ["password", "12345678", "123456789", "qwerty123", "iloveyou", "admin123", "letmein1", "gharguru"];

export const RULES = [
  { key: "len", label: "At least 8 characters", test: (p) => p.length >= 8 },
  { key: "letter", label: "At least one letter", test: (p) => /[A-Za-z]/.test(p) },
  { key: "num", label: "At least one number", test: (p) => /\d/.test(p) },
];

export const LEVELS = [
  { label: "Too weak", bar: "bg-rose-500", text: "text-rose-400" },
  { label: "Weak", bar: "bg-rose-500", text: "text-rose-400" },
  { label: "Fair", bar: "bg-amber-400", text: "text-amber-300" },
  { label: "Good", bar: "bg-teal-400", text: "text-teal-300" },
  { label: "Strong", bar: "bg-emerald-400", text: "text-emerald-300" },
];

/** Returns { score 0-4, checks, tips, ok } for a password. */
export function checkPassword(password) {
  const checks = RULES.map((r) => ({ ...r, pass: r.test(password) }));
  const lower = password.toLowerCase();
  const isCommon = COMMON.some((w) => lower.includes(w));
  const meetsRules = checks.every((c) => c.pass);

  // Strength bar (information only)
  let score = 0;
  if (password.length > 0) {
    if (!meetsRules) {
      score = 1;
    } else {
      const bonus =
        (password.length >= 12 ? 1 : 0) +
        (/[^A-Za-z0-9]/.test(password) ? 1 : 0) +
        (/[a-z]/.test(password) && /[A-Z]/.test(password) ? 1 : 0);
      score = bonus >= 2 ? 4 : bonus === 1 ? 3 : 2;
      if (isCommon) score = 2;
    }
  }

  const tips = [];
  if (isCommon) tips.push("This looks like a very common password. Try something more personal.");
  else if (meetsRules && score < 4) tips.push("Make it stronger (optional): add a symbol like @ or #, or make it 12+ characters.");

  return { score, checks, tips, ok: meetsRules && !isCommon };
}

/** Makes a random strong password using the browser's secure random generator. */
export function generatePassword(length = 14) {
  const sets = [
    "abcdefghijkmnopqrstuvwxyz",
    "ABCDEFGHJKLMNPQRSTUVWXYZ",
    "23456789",
    "!@#$%&*?",
  ];
  const all = sets.join("");
  const rand = (n) => {
    const a = new Uint32Array(1);
    crypto.getRandomValues(a);
    return a[0] % n;
  };
  const chars = sets.map((s) => s[rand(s.length)]); // at least one of each kind
  while (chars.length < length) chars.push(all[rand(all.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}
