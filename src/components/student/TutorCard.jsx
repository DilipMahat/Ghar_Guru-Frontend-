import { LEVELS } from "../../utils/levels";

/*
  One tutor card, shown in the 3D tutor carousel.
  RULE: "Request tutor" works only after the student has taken the eligibility test in one
  of the tutor's subjects (the dashboard only lists tutors for tested subjects, and
  addRequest() checks the rule again).
*/
function TutorCard({ t, subject, level, requested, onRequest }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[1.75rem] bg-linear-to-br from-teal-300/80 via-cyan-300/50 to-emerald-400/70 p-[1.5px] shadow-2xl shadow-black/60">
      <div className="flex h-full flex-col rounded-[1.7rem] bg-slate-950/90 p-5 backdrop-blur-xl sm:p-6">
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-400 to-teal-500 text-2xl font-extrabold text-slate-950 shadow-lg shadow-teal-500/30">
            {t.name.charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-lg font-extrabold text-white sm:text-xl">{t.name}</h3>
            <p className="truncate text-xs text-slate-400 sm:text-sm">
              {t.experience} · {t.qualification}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {t.near && <span className="rounded-full bg-teal-400/15 px-2.5 py-1 text-xs font-bold text-teal-200 ring-1 ring-teal-300/30">📍 Near you</span>}
          {t.verified ? (
            <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-bold text-emerald-200 ring-1 ring-emerald-300/30">✓ Verified</span>
          ) : (
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold text-slate-300">Awaiting verification</span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {t.matching.map((s) => (
            <span key={s} className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-slate-100">{s}</span>
          ))}
        </div>

        {t.teachAreas?.length > 0 && (
          <p className="mt-3 line-clamp-2 text-xs text-slate-400">📍 Teaches in: {t.teachAreas.join(", ")}</p>
        )}

        <p className="mt-4 text-2xl font-extrabold text-white">
          Rs {t.fee} <span className="text-xs font-medium text-slate-400">/ month</span>
        </p>

        <div className="mt-auto pt-4">
          {requested ? (
            <p className="rounded-2xl bg-emerald-400/10 py-3 text-center text-sm font-bold text-emerald-200 ring-1 ring-emerald-300/30">✓ Request sent</p>
          ) : subject ? (
            <button
              onClick={onRequest}
              className="w-full rounded-2xl bg-linear-to-r from-emerald-400 to-teal-400 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-400/30 transition hover:-translate-y-0.5"
            >
              Request tutor
              <span className="block text-[11px] font-semibold opacity-70">
                for {subject} · your level: {LEVELS[level]}
              </span>
            </button>
          ) : (
            <p className="rounded-2xl bg-white/10 py-3 text-center text-sm font-bold text-slate-300">🔒 Take the test first</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default TutorCard;
