import { useState } from "react";
import { LEVELS } from "../../utils/password";

export const fieldClass =
  "w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition focus:border-teal-300 focus:ring-2 focus:ring-teal-300/30";

/** Password input with a show/hide button. */
export function PasswordInput({ value, onChange, placeholder, name, autoComplete }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        name={name}
        type={show ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`${fieldClass} pr-16`}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs font-bold text-teal-300 transition hover:bg-white/10"
      >
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}

/** Strength bar + checklist + tips under the password box. */
export function StrengthMeter({ password, result }) {
  if (!password) return null;
  const level = LEVELS[result.score];
  return (
    <div className="mt-3 rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
      <div className="flex items-center gap-3">
        <div className="grid flex-1 grid-cols-4 gap-1.5">
          {[1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${i <= result.score ? level.bar : "bg-white/15"}`}
            />
          ))}
        </div>
        <span className={`text-xs font-extrabold ${level.text}`}>{level.label}</span>
      </div>

      <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
        {result.checks.map((c) => (
          <li
            key={c.key}
            className={`flex items-center gap-2 text-xs font-medium ${c.pass ? "text-emerald-300" : "text-slate-400"}`}
          >
            <span>{c.pass ? "✓" : "○"}</span>
            {c.label}
          </li>
        ))}
      </ul>

      {result.tips.length > 0 && (
        <ul className="mt-3 space-y-1 border-t border-white/10 pt-3">
          {result.tips.map((t) => (
            <li key={t} className="text-xs text-amber-300">
              💡 {t}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
