import Avatar from "../common/Avatar";
import { LEVELS } from "../../utils/levels";

/*
  One tutor card, shown in the 3D tutor carousel.
  The photo fills the top of the card, with the name on top of it.
  RULE: "Request tutor" works only after the student has taken the eligibility test in one
  of the tutor's subjects (the dashboard only lists tutors for tested subjects, and
  addRequest() checks the rule again).
*/
function TutorCard({ t, subject, level, requested, onRequest }) {
  return (
    <div className="h-full w-full overflow-hidden rounded-[1.75rem] bg-linear-to-br from-teal-300/80 via-cyan-300/50 to-emerald-400/70 p-[1.5px] shadow-2xl shadow-black/60">
      <div className="flex h-full flex-col overflow-hidden rounded-[1.7rem] bg-slate-950">
        {/* photo */}
        <div className="relative min-h-0 flex-[0_0_44%] overflow-hidden">
          <div className="absolute inset-0">
            <Avatar src={t.photo} name={t.name} className="h-full w-full rounded-none" />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/25 to-transparent" />

          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {t.near && <span className="rounded-full bg-slate-950/70 px-2.5 py-1 text-[11px] font-bold text-teal-200 ring-1 ring-teal-300/40 backdrop-blur">📍 Near you</span>}
            {t.verified ? (
              <span className="rounded-full bg-slate-950/70 px-2.5 py-1 text-[11px] font-bold text-emerald-200 ring-1 ring-emerald-300/40 backdrop-blur">✓ Verified</span>
            ) : (
              <span className="rounded-full bg-slate-950/70 px-2.5 py-1 text-[11px] font-bold text-slate-200 ring-1 ring-white/20 backdrop-blur">Awaiting verification</span>
            )}
          </div>

          <div className="absolute inset-x-4 bottom-3">
            <h3 className="truncate text-[clamp(1.15rem,2vw,1.5rem)] font-extrabold leading-tight text-white drop-shadow">{t.name}</h3>
            <p className="truncate text-xs font-medium text-slate-200 sm:text-sm">
              {t.experience} · {t.qualification}
            </p>
          </div>
        </div>

        {/* details */}
        <div className="flex min-h-0 flex-1 flex-col px-4 pb-4 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {t.matching.map((s) => (
              <span key={s} className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-slate-100">{s}</span>
            ))}
          </div>

          {t.teachAreas?.length > 0 && (
            <p className="mt-2 line-clamp-2 text-xs text-slate-400">📍 Teaches in: {t.teachAreas.join(", ")}</p>
          )}

          <p className="mt-2 text-2xl font-extrabold text-white">
            Rs {t.fee} <span className="text-xs font-medium text-slate-400">/ month</span>
          </p>

          <div className="mt-auto pt-3">
            {requested ? (
              <p className="rounded-2xl bg-emerald-400/10 py-3 text-center text-sm font-bold text-emerald-200 ring-1 ring-emerald-300/30">✓ Request sent</p>
            ) : subject ? (
              <button
                onClick={onRequest}
                className="w-full rounded-2xl bg-linear-to-r from-emerald-400 to-teal-400 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-400/30 transition hover:-translate-y-0.5"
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
    </div>
  );
}

export default TutorCard;
