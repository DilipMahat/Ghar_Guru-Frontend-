import { LEVELS, LEVEL_STYLE } from "../../utils/levels";

const TYPE_LABEL = { eligibility: "Eligibility", monthly: "Monthly", practice: "Practice" };

/* Progress for every chosen subject: level, score history bars, last tests */
function ProgressPanel({ subjects, resultsFor, levelOf }) {
  if (subjects.length === 0) return null;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {subjects.map((s) => {
        const results = resultsFor(s);
        const level = levelOf(s);
        const scored = results.filter((r) => r.type !== "practice");
        const last = results.slice(-8);

        return (
          <div key={s} className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-white">{s}</h3>
              {level !== null ? (
                <span className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${LEVEL_STYLE[level]}`}>{LEVELS[level]}</span>
              ) : (
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-slate-300">Not tested</span>
              )}
            </div>

            {results.length === 0 ? (
              <p className="mt-4 text-sm text-slate-400">Take the eligibility test to start tracking your progress.</p>
            ) : (
              <>
                <div className="mt-4 flex h-24 items-end gap-2">
                  {last.map((r) => {
                    const pct = Math.round((r.score / r.total) * 100);
                    return (
                      <div key={r.id} className="flex flex-1 flex-col items-center gap-1" title={`${TYPE_LABEL[r.type]}: ${r.score}/${r.total}`}>
                        <span className="text-[10px] font-bold text-slate-300">{pct}%</span>
                        <div
                          className={`w-full rounded-t-md ${r.type === "practice" ? "bg-slate-400/50" : "bg-linear-to-t from-teal-500 to-cyan-300"}`}
                          style={{ height: `${Math.max(pct, 6) * 0.6}px` }}
                        />
                      </div>
                    );
                  })}
                </div>
                <p className="mt-3 text-xs text-slate-400">
                  {scored.length} level test{scored.length === 1 ? "" : "s"} · {results.length - scored.length} practice · grey bars are practice
                </p>
                <ul className="mt-3 space-y-1 border-t border-white/10 pt-3">
                  {results.slice(-3).reverse().map((r) => (
                    <li key={r.id} className="flex justify-between text-xs text-slate-300">
                      <span>{TYPE_LABEL[r.type]} · {new Date(r.date).toLocaleDateString()}</span>
                      <b className="text-white">{r.score}/{r.total}</b>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default ProgressPanel;
