import { useState } from "react";
import Navbar from "../../components/common/Navbar";
import Reveal from "../../components/common/Reveal";
import ScrollProgress from "../../components/common/ScrollProgress";
import ScrollSection from "../../components/common/ScrollSection";
import SmoothScroll from "../../components/common/SmoothScroll";
import StepRail from "../../components/student/StepRail";
import ProgressPanel from "../../components/student/ProgressPanel";
import TeacherRecommendations from "../../components/student/TeacherRecommendations";
import TestRunner from "../../components/student/TestRunner";
import { SUBJECTS } from "../../data/subjects";
import { useAuth } from "../../context/AuthContext";
import { useProgress } from "../../hooks/useProgress";
import { LEVELS, LEVEL_STYLE, QUESTION_COUNT } from "../../utils/levels";

const STEPS_ALL = [
  { id: "tests", label: "Test" },
  { id: "level", label: "Level" },
  { id: "tutors", label: "Tutors" },
  { id: "near", label: "Near you" },
];

function StudentDashboard() {
  const { user } = useAuth();
  const progress = useProgress(user.id);
  const { data, toggleSubject, addResults, resultsFor, levelOf, hasEligibility, canTakeMonthly, requestSubjectFor, hasRequested, addRequest } = progress;

  const [active, setActive] = useState(null); // { jobs: [ { subject, type, currentLevel } ] }
  const [selected, setSelected] = useState([]); // subjects ticked for the next test

  // which test a subject is ready for: first the eligibility test, then the monthly one
  const nextTest = (s) => (!hasEligibility(s) ? "eligibility" : canTakeMonthly(s) ? "monthly" : null);
  const toggleSelected = (s) => setSelected((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));
  const ready = data.subjects.filter(nextTest);
  const chosen = selected.filter((s) => ready.includes(s));

  const startTests = () =>
    setActive({ jobs: chosen.map((s) => ({ subject: s, type: nextTest(s), currentLevel: levelOf(s) })) });

  // subjects the student has already taken the eligibility test in (this unlocks the sections below)
  const tested = data.subjects.filter(hasEligibility);
  const steps = tested.length ? STEPS_ALL : STEPS_ALL.slice(0, 1);

  const tutorList = ({ onlyNear, emptyText }) => (
    <TeacherRecommendations
      subjects={tested}
      area={user.area}
      onlyNear={onlyNear}
      emptyText={emptyText}
      requestSubjectFor={requestSubjectFor}
      levelOf={levelOf}
      hasRequested={hasRequested}
      onRequest={(t, subject) => addRequest(t.id, subject)}
      onLocked={() => {}}
    />
  );

  const tests = data.results.length;
  const avg = tests ? Math.round((data.results.reduce((s, r) => s + r.score / r.total, 0) / tests) * 100) : 0;

  return (
    <main className="min-h-screen pb-16">
      <SmoothScroll />
      <ScrollProgress />
      <Navbar />
      <StepRail steps={steps} />

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        {/* Welcome */}
        <Reveal>
          <div className="rounded-[2rem] bg-linear-to-br from-teal-300 via-cyan-300 to-teal-500 p-[2px] shadow-2xl shadow-black/40">
            <div className="grid gap-6 rounded-[1.9rem] bg-slate-950/85 p-6 backdrop-blur-2xl sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
                  <span className="h-px w-8 bg-teal-300" />
                  Student dashboard
                </p>
                <h1 className="mt-3 text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
                  Welcome, {user.name.split(" ")[0]} 👋
                </h1>
                <p className="mt-2 text-slate-300">📍 {[user.area, user.city].filter(Boolean).join(", ")}{user.level ? ` · ${user.level}` : ""}</p>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  [data.subjects.length, "Subjects"],
                  [tests, "Tests taken"],
                  [`${avg}%`, "Avg. score"],
                ].map(([n, l]) => (
                  <div key={l} className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                    <p className="text-2xl font-extrabold text-white">{n}</p>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* STEP 1: choose subjects + take the test (always visible) */}
        <ScrollSection
          id="tests"
          tag="Step 1"
          title={["Take", "a test"]}
          sub="Choose your subjects, then tick the ones you want to be tested on. Your first test in a subject is the eligibility test, which sets your skill level. After that you take a monthly test to move up."
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400">Your subjects</p>
          <div className="flex flex-wrap gap-2">
            {SUBJECTS.map((s) => (
              <button
                key={s}
                onClick={() => toggleSubject(s)}
                className={`rounded-full px-4 py-2 text-sm font-bold ring-1 transition ${
                  data.subjects.includes(s) ? "bg-teal-500 text-white ring-teal-300" : "bg-white/10 text-slate-200 ring-white/15 hover:bg-white/15"
                }`}
              >
                {data.subjects.includes(s) ? "✓ " : ""}{s}
              </button>
            ))}
          </div>

          {data.subjects.length === 0 ? (
            <p className="mt-6 rounded-2xl bg-white/5 px-4 py-3 text-sm text-slate-300 ring-1 ring-white/10">Choose at least one subject above to see your tests.</p>
          ) : (
            <>
              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {data.subjects.map((s) => {
                  const level = levelOf(s);
                  const type = nextTest(s);
                  const on = chosen.includes(s);
                  return (
                    <div key={s} className={`flex flex-col rounded-3xl p-5 ring-1 transition ${on ? "bg-teal-400/10 ring-2 ring-teal-300" : "bg-white/5 ring-white/10"}`}>
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-extrabold text-white">{s}</h3>
                        {level !== null && (
                          <span className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${LEVEL_STYLE[level]}`}>{LEVELS[level]}</span>
                        )}
                      </div>

                      {type ? (
                        <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-2xl bg-white/5 px-3 py-3 ring-1 ring-white/10 hover:bg-white/10">
                          <input type="checkbox" checked={on} onChange={() => toggleSelected(s)} className="h-5 w-5 accent-teal-500" />
                          <span className="text-sm font-bold text-white">
                            {type === "eligibility" ? "Eligibility test" : "Monthly test"}
                            <span className="block text-xs font-medium text-slate-400">{QUESTION_COUNT[type]} questions</span>
                          </span>
                        </label>
                      ) : (
                        <p className="mt-4 rounded-2xl bg-white/5 px-3 py-3 text-center text-xs font-semibold text-slate-300">
                          Monthly test done. The next one opens next month.
                        </p>
                      )}

                      {hasEligibility(s) && (
                        <button
                          onClick={() => setActive({ jobs: [{ subject: s, type: "practice", currentLevel: level }] })}
                          className="mt-3 w-full rounded-2xl bg-white/10 py-2.5 text-sm font-bold text-white transition hover:bg-white/15"
                        >
                          Practice questions ({QUESTION_COUNT.practice})
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <p className="text-sm text-slate-300">
                  {chosen.length === 0
                    ? "Tick the subjects you want to be tested on."
                    : `${chosen.length} subject${chosen.length === 1 ? "" : "s"} selected: ${chosen.join(", ")}`}
                </p>
                <div className="flex gap-2">
                  {ready.length > 1 && (
                    <button onClick={() => setSelected(chosen.length === ready.length ? [] : ready)} className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-slate-200 hover:bg-white/15">
                      {chosen.length === ready.length ? "Clear" : "Select all"}
                    </button>
                  )}
                  <button
                    onClick={startTests}
                    disabled={chosen.length === 0}
                    className="rounded-full bg-linear-to-r from-teal-500 to-cyan-500 px-6 py-2 text-sm font-extrabold text-white shadow-lg shadow-teal-500/30 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Start test →
                  </button>
                </div>
              </div>
            </>
          )}
        </ScrollSection>

        {/* Everything below appears only after the first test is done */}
        {tested.length > 0 && (
          <>
            {/* STEP 2: skill level */}
            <ScrollSection id="level" tag="Step 2" title={["Your", "skill level"]} sub="Your level and scores for every subject you have taken a test in.">
              <ProgressPanel subjects={tested} resultsFor={resultsFor} levelOf={levelOf} />
            </ScrollSection>

            {/* STEP 3: all tutors for the tested subjects */}
            <ScrollSection
              id="tutors"
              tag="Step 3"
              title={["Our", "tutors"]}
              sub={`Tutors in Itahari for ${tested.join(", ")}. Take the test in another subject to see its tutors too.`}
            >
              {tutorList({ onlyNear: false })}
            </ScrollSection>

            {/* STEP 4: tutors near the student */}
            <ScrollSection
              id="near"
              tag="Step 4"
              title={["Tutors", "near you"]}
              sub={`Tutors who teach in or near ${user.area || "you"}.`}
            >
              {tutorList({ onlyNear: true, emptyText: `No tutors in ${user.area || "your area"} yet. See "Our tutors" above for all of Itahari.` })}
            </ScrollSection>
          </>
        )}
      </div>

      {active && (
        <TestRunner
          key={active.jobs.map((x) => x.subject + x.type).join("|")}
          jobs={active.jobs}
          onFinish={(list) => {
            addResults(list);
            setSelected([]);
          }}
          onClose={() => {
            setActive(null);
            setTimeout(() => document.getElementById("level")?.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
          }}
        />
      )}
    </main>
  );
}

export default StudentDashboard;