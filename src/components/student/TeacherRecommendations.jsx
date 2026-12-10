import { recommendTeachers } from "../../services/teacherService";
import { LEVELS } from "../../utils/levels";

/*
  Tutors who teach the student's subjects, nearest first.
  RULE: the "Request tutor" button works only after the student has taken the
  eligibility test in one of that tutor's subjects. Until then it is locked.
*/
function TeacherRecommendations({ subjects, area, onlyNear = false, emptyText, requestSubjectFor, levelOf, hasRequested, onRequest, onLocked }) {
  if (subjects.length === 0) {
    return <p className="rounded-2xl bg-white/5 p-5 text-sm text-slate-300 ring-1 ring-white/10">Choose your subjects above to see tutors near you.</p>;
  }

  const teachers = recommendTeachers({ subjects, area }).filter((t) => !onlyNear || t.near);
  if (teachers.length === 0) {
    return (
      <p className="rounded-2xl bg-white/5 p-5 text-sm text-slate-300 ring-1 ring-white/10">
        {emptyText || "No tutors for your subjects yet. Tutors who sign up will appear here."}
      </p>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {teachers.map((t) => {
        const subject = requestSubjectFor(t.matching); // a subject the student has been tested in, or null
        const requested = hasRequested(t.id);
        const level = subject ? levelOf(subject) : null;

        return (
          <div key={t.id} className="flex flex-col rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
            <div className="flex items-start gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-400 to-teal-500 text-lg font-extrabold text-slate-950">
                {t.name.charAt(0).toUpperCase()}
              </span>
              <div className="min-w-0">
                <h3 className="truncate font-extrabold text-white">{t.name}</h3>
                <p className="text-xs text-slate-400">{t.experience} · {t.qualification}</p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {t.near && <span className="rounded-full bg-teal-400/15 px-2.5 py-1 text-xs font-bold text-teal-200 ring-1 ring-teal-300/30">📍 Near you</span>}
              {t.verified ? (
                <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-bold text-emerald-200 ring-1 ring-emerald-300/30">✓ Verified</span>
              ) : (
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold text-slate-300">Awaiting verification</span>
              )}
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {t.matching.map((s) => (
                <span key={s} className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-slate-100">{s}</span>
              ))}
            </div>

            <p className="mt-3 font-extrabold text-white">Rs {t.fee} <span className="text-xs font-medium text-slate-400">/ month</span></p>

            <div className="mt-auto pt-4">
              {requested ? (
                <p className="rounded-2xl bg-emerald-400/10 py-2.5 text-center text-sm font-bold text-emerald-200 ring-1 ring-emerald-300/30">✓ Request sent</p>
              ) : subject ? (
                <button
                  onClick={() => onRequest(t, subject)}
                  className="w-full rounded-2xl bg-linear-to-r from-emerald-400 to-teal-400 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-400/30 transition hover:-translate-y-0.5"
                >
                  Request tutor
                  <span className="block text-[11px] font-semibold opacity-70">for {subject} · your level: {LEVELS[level]}</span>
                </button>
              ) : (
                <button
                  onClick={onLocked}
                  className="w-full rounded-2xl bg-white/10 py-2.5 text-sm font-bold text-slate-200 ring-1 ring-white/15 transition hover:bg-white/15"
                >
                  🔒 Take the {t.matching[0]} test first
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default TeacherRecommendations;
