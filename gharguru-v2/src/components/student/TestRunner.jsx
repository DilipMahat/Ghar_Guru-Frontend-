import { useEffect, useRef, useState } from "react";
import { generateQuestions } from "../../services/questionService";
import { BAND_LABEL, bandOf } from "../../utils/classes";
import { adjustLevel, LEVELS, levelFromScore, QUESTION_COUNT, TIME_PER_QUESTION } from "../../utils/levels";

const TITLES = {
  eligibility: "Eligibility test",
  monthly: "Monthly practice test",
  practice: "Practice questions",
};

/*
  Full-screen test window.
  jobs = [ { subject, type, currentLevel }, ... ]   one entry per subject, taken one after another.

  RULES (as requested):
   - Once the test begins there is NO close button and nothing is saved.
   - If the student refreshes or closes the page, the test is gone. They start again
     from the beginning with newly made questions and a fresh score.
   - Results are saved only when the whole test is finished: onFinish(results).
   - Every question has 30 seconds. When the time ends the question counts as wrong
     and the test moves on by itself.
   - Questions follow the student's class syllabus (classLevel).
*/
function TestRunner({ jobs, classLevel, onFinish, onClose }) {
  const [list] = useState(jobs); // fixed for the whole session
  const [phase, setPhase] = useState("intro"); // intro | loading | quiz | result | error
  const [sets, setSets] = useState([]); // questions for each subject
  const [answers, setAnswers] = useState([]); // chosen option for each question, per subject
  const [j, setJ] = useState(0); // which subject
  const [i, setI] = useState(0); // which question
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);
  const [left, setLeft] = useState(TIME_PER_QUESTION); // seconds left for this question
  const nextRef = useRef(null);

  // Warn before the page is refreshed or closed while the test is running
  const running = phase === "loading" || phase === "quiz";
  useEffect(() => {
    if (!running) return undefined;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [running]);

  const begin = async () => {
    setPhase("loading");
    try {
      const all = await Promise.all(
        list.map((job) =>
          generateQuestions({
            subject: job.subject,
            classLevel,
            level: LEVELS[job.currentLevel ?? 0],
            count: QUESTION_COUNT[job.type],
            purpose: job.type,
          })
        )
      );
      setSets(all);
      setAnswers(all.map((qs) => Array(qs.length).fill(undefined)));
      setPhase("quiz");
    } catch (e) {
      setError(e.message);
      setPhase("error");
    }
  };

  const job = list[j];
  const qs = sets[j] || [];
  const q = qs[i];
  const lastQuestion = i + 1 === qs.length;
  const lastSubject = j + 1 === list.length;

  const choose = (k) =>
    setAnswers(answers.map((row, r) => (r === j ? row.map((v, c) => (c === i ? k : v)) : row)));

  const finishAll = () => {
    const out = list.map((jb, r) => {
      const score = sets[r].filter((qq, c) => answers[r][c] === qq.answerIndex).length;
      const ratio = score / sets[r].length;
      let level = jb.currentLevel;
      if (jb.type === "eligibility") level = levelFromScore(ratio);
      if (jb.type === "monthly") level = adjustLevel(jb.currentLevel ?? 0, ratio);
      return { subject: jb.subject, type: jb.type, score, total: sets[r].length, level, previousLevel: jb.currentLevel };
    });
    setResults(out);
    setPhase("result");
    onFinish(out); // saved only now, at the very end
  };

  const next = () => {
    setLeft(TIME_PER_QUESTION);
    if (!lastQuestion) return setI(i + 1);
    if (!lastSubject) {
      setJ(j + 1);
      return setI(0);
    }
    return finishAll();
  };

  // 30-second countdown for every question (uses the clock, so it stays correct even if the tab is slow)
  nextRef.current = next;
  useEffect(() => {
    if (phase !== "quiz") return undefined;
    const deadline = Date.now() + TIME_PER_QUESTION * 1000;
    setLeft(TIME_PER_QUESTION);
    const id = setInterval(() => {
      const secs = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setLeft(secs);
      if (secs === 0) {
        clearInterval(id);
        nextRef.current(); // time is up: counts as wrong, move on
      }
    }, 250);
    return () => clearInterval(id);
  }, [phase, j, i]);

  const note = (r) => {
    if (r.type === "eligibility") return `Starting level: ${LEVELS[r.level]}`;
    if (r.type === "monthly") {
      if (r.level > r.previousLevel) return `Moved up to ${LEVELS[r.level]} 🎉`;
      if (r.level < r.previousLevel) return `Now ${LEVELS[r.level]}. Keep practising!`;
      return `Level stays ${LEVELS[r.level]}`;
    }
    return "Practice does not change your level";
  };

  const canClose = phase === "intro" || phase === "result" || phase === "error";

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-slate-950/95 px-4 py-8 backdrop-blur-sm">
      <div className="mx-auto max-w-2xl rounded-[2rem] bg-linear-to-br from-teal-300 via-cyan-300 to-emerald-400 p-[2px] shadow-2xl shadow-black/50">
        <div className="rounded-[1.9rem] bg-slate-950 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-teal-300">{TITLES[list[0].type]}</p>
              <h2 className="text-2xl font-extrabold text-white">
                {phase === "quiz" ? job.subject : list.map((x) => x.subject).join(" · ")}
              </h2>
              {phase === "quiz" && list.length > 1 && (
                <p className="text-sm font-semibold text-slate-400">Subject {j + 1} of {list.length}</p>
              )}
            </div>
            {canClose && (
              <button onClick={onClose} className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold text-slate-200 hover:bg-white/20">
                ✕ Close
              </button>
            )}
          </div>

          {/* Before starting: the rules */}
          {phase === "intro" && (
            <div className="mt-6">
              <ul className="space-y-3 text-slate-200">
                {list.map((x) => (
                  <li key={x.subject} className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                    <b>{x.subject}</b>
                    <span className="text-sm text-slate-400">{QUESTION_COUNT[x.type]} questions</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 rounded-2xl bg-amber-400/10 p-4 text-sm text-amber-100 ring-1 ring-amber-300/30">
                <p className="font-extrabold">Before you begin</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Every question has <b>{TIME_PER_QUESTION} seconds</b>. When time runs out, the question counts as wrong and the test moves on by itself.</li>
                  <li>Questions are medium to hard and follow your <b>{BAND_LABEL[bandOf(classLevel)]}</b>.</li>
                  <li>Once you start, you <b>cannot close or pause</b> the test.</li>
                  <li>If you refresh or leave the page, the test <b>starts again from the beginning</b> with new questions and your score is lost.</li>
                  <li>Your result is saved only when you finish.</li>
                </ul>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button onClick={onClose} className="rounded-2xl bg-white/10 py-3 font-bold text-white hover:bg-white/15">Not now</button>
                <button onClick={begin} className="rounded-2xl bg-linear-to-r from-teal-500 to-cyan-500 py-3 font-extrabold text-white shadow-lg shadow-teal-500/30 hover:-translate-y-0.5">
                  Begin test →
                </button>
              </div>
            </div>
          )}

          {phase === "loading" && (
            <div className="py-16 text-center">
              <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-teal-300/30 border-t-teal-300" />
              <p className="mt-5 text-lg font-bold text-white">Preparing your questions...</p>
              <p className="mt-1 text-sm text-slate-400">Making a fresh test from your {BAND_LABEL[bandOf(classLevel)]}.</p>
            </div>
          )}

          {phase === "error" && (
            <div className="py-12 text-center">
              <p className="font-semibold text-rose-300">{error}</p>
              <button onClick={onClose} className="mt-5 rounded-full bg-white/10 px-5 py-2 font-bold text-white hover:bg-white/20">Back</button>
            </div>
          )}

          {phase === "quiz" && q && (
            <div className="mt-5">
              <p className="rounded-xl bg-white/5 px-3 py-2 text-xs font-semibold text-slate-400">
                🔒 Test in progress. Do not refresh or leave this page, or you will have to start again.
              </p>

              <div className="mt-5 flex items-center justify-between text-sm font-semibold text-slate-300">
                <span>Question {i + 1} of {qs.length}</span>
                <span
                  data-timer
                  className={`flex items-center gap-2 rounded-full px-3 py-1 text-base font-extrabold tabular-nums ring-1 ${
                    left <= 5 ? "animate-pulse bg-rose-500/20 text-rose-200 ring-rose-300/40" : left <= 10 ? "bg-amber-400/15 text-amber-200 ring-amber-300/40" : "bg-teal-400/10 text-teal-200 ring-teal-300/30"
                  }`}
                >
                  ⏱ 0:{String(left).padStart(2, "0")}
                </span>
              </div>
              {/* question progress */}
              <div className="mt-2 flex gap-1">
                {qs.map((_, n) => (
                  <span key={n} className={`h-1.5 flex-1 rounded-full ${n < i ? "bg-teal-400" : n === i ? "bg-teal-200" : "bg-white/10"}`} />
                ))}
              </div>
              {/* time left for this question */}
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full transition-[width] duration-300 ease-linear ${left <= 5 ? "bg-rose-400" : left <= 10 ? "bg-amber-300" : "bg-linear-to-r from-teal-400 to-cyan-400"}`}
                  style={{ width: `${(left / TIME_PER_QUESTION) * 100}%` }}
                />
              </div>

              <h3 data-q className="mt-6 text-xl font-bold leading-snug text-white">{q.question}</h3>
              <div className="mt-5 space-y-3">
                {q.options.map((o, k) => (
                  <button
                    key={o + k}
                    data-opt
                    onClick={() => choose(k)}
                    className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left font-semibold ring-1 transition ${
                      answers[j][i] === k ? "bg-teal-500/20 text-white ring-2 ring-teal-300" : "bg-white/5 text-slate-200 ring-white/15 hover:bg-white/10"
                    }`}
                  >
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${answers[j][i] === k ? "bg-teal-400 text-slate-950" : "bg-white/10 text-slate-300"}`}>
                      {String.fromCharCode(65 + k)}
                    </span>
                    <span data-opt-text>{o}</span>
                  </button>
                ))}
              </div>

              <button
                data-next
                onClick={next}
                disabled={answers[j][i] === undefined}
                className="mt-6 w-full rounded-2xl bg-linear-to-r from-teal-500 to-cyan-500 py-3 font-extrabold text-white shadow-lg shadow-teal-500/30 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {!lastQuestion ? "Next →" : !lastSubject ? `Next subject: ${list[j + 1].subject} →` : "Finish test"}
              </button>
            </div>
          )}

          {phase === "result" && (
            <div className="mt-6">
              <div className="space-y-3">
                {results.map((r) => (
                  <div key={r.subject} className="flex items-center justify-between rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                    <div>
                      <p className="text-lg font-extrabold text-white">{r.subject}</p>
                      <p className="text-sm font-semibold text-teal-300">{note(r)}</p>
                    </div>
                    <p className="text-3xl font-extrabold text-white">
                      {r.score}<span className="text-lg text-slate-400"> / {r.total}</span>
                    </p>
                  </div>
                ))}
              </div>

              <h3 className="mt-6 text-sm font-bold uppercase tracking-widest text-slate-400">Review your answers</h3>
              <div className="mt-3 space-y-3">
                {list.map((jb, r) => (
                  <details key={jb.subject} className="rounded-2xl bg-white/5 ring-1 ring-white/10">
                    <summary className="cursor-pointer px-4 py-3 font-bold text-white">{jb.subject}</summary>
                    <div className="space-y-3 px-4 pb-4">
                      {sets[r].map((qq, c) => {
                        const ok = answers[r][c] === qq.answerIndex;
                        return (
                          <div key={qq.id} className={`rounded-xl p-3 ring-1 ${ok ? "bg-emerald-400/10 ring-emerald-300/30" : "bg-rose-400/10 ring-rose-300/30"}`}>
                            <p className="font-bold text-white">{c + 1}. {qq.question}</p>
                            <p className="mt-1 text-sm text-slate-300">
                              Your answer: <b className={ok ? "text-emerald-300" : "text-rose-300"}>{answers[r][c] === undefined ? "No answer (time up)" : qq.options[answers[r][c]]}</b>
                              {!ok && <> · Correct: <b className="text-emerald-300">{qq.options[qq.answerIndex]}</b></>}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">{qq.explanation}</p>
                          </div>
                        );
                      })}
                    </div>
                  </details>
                ))}
              </div>

              <button onClick={onClose} className="mt-6 w-full rounded-2xl bg-linear-to-r from-teal-500 to-cyan-500 py-3 font-extrabold text-white shadow-lg shadow-teal-500/30 hover:-translate-y-0.5">
                Back to dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TestRunner;
