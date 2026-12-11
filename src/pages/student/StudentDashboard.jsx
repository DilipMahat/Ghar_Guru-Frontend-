import { useState } from "react";
import Navbar from "../../components/common/Navbar";
import Reveal from "../../components/common/Reveal";
import ScrollProgress from "../../components/common/ScrollProgress";
import ScrollSection from "../../components/common/ScrollSection";
import SmoothScroll from "../../components/common/SmoothScroll";
import StepRail from "../../components/student/StepRail";
import ProgressPanel from "../../components/student/ProgressPanel";
import TestRunner from "../../components/student/TestRunner";
import TutorCard from "../../components/student/TutorCard";
import TutorStage from "../../components/student/TutorStage";
import { SUBJECTS } from "../../data/subjects";
import { useAuth } from "../../context/AuthContext";
import { useProgress } from "../../hooks/useProgress";
import { recommendTeachers } from "../../services/teacherService";
import { BAND_LABEL, bandOf, CLASS_LEVELS } from "../../utils/classes";
import { LEVELS, LEVEL_STYLE, QUESTION_COUNT, TIME_PER_QUESTION } from "../../utils/levels";

const STEPS_ALL = [
  { id: "tests", label: "Test" },
  { id: "level", label: "Level" },
  { id: "tutors", label: "Tutors" },
  { id: "near", label: "Near you" },
];

const ICON = {
  Mathematics: "➗",
  Science: "🔬",
  English: "📖",
  Nepali: "📝",
  "Social Studies": "🌏",
  Physics: "⚛️",
  Chemistry: "🧪",
  Biology: "🧬",
  Computer: "💻",
  Accountancy: "📒",
  Economics: "📈",
};

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
};

function StudentDashboard() {
  const { user } = useAuth();
  const progress = useProgress(user.id);
  const { data, setClassLevel, toggleSubject, addResults, resultsFor, levelOf, hasEligibility, canTakeMonthly, requestSubjectFor, hasRequested, addRequest } = progress;

  const [active, setActive] = useState(null); // { jobs: [ { subject, type, currentLevel } ] }
  const [selected, setSelected] = useState([]); // subjects ticked for the next test

  // the class picked on the dashboard, or the one chosen at sign-up
  const classLevel = data.classLevel || user.level || "";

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

  const ourTutors = tested.length ? recommendTeachers({ subjects: tested, area: user.area }) : [];
  const nearTutors = ourTutors.filter((t) => t.near);

  const renderTutor = (t) => {
    const subject = requestSubjectFor(t.matching);
    return (
      <TutorCard
        t={t}
        subject={subject}
        level={subject ? levelOf(subject) : null}
        requested={hasRequested(t.id)}
        onRequest={() => addRequest(t.id, subject)}
      />
    );
  };

  const tests = data.results.length;
  const avg = tests ? Math.round((data.results.reduce((s, r) => s + r.score / r.total, 0) / tests) * 100) : 0;
  const first = (user.name || "Student").split(" ")[0];

  const nextStep = !classLevel
    ? "Start here: choose your class, then your subjects."
    : data.subjects.length === 0
      ? "Next: choose the subjects you want to study."
      : tested.length === 0
        ? "Next: take your first test to find your skill level and unlock tutors."
        : "Your skill level and tutors are ready. Scroll down to see them.";

  return (
    <main className="min-h-screen pb-16">
      <SmoothScroll />
      <ScrollProgress />
      <Navbar />
      <StepRail steps={steps} />

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        {/* Welcome */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-teal-300 via-cyan-300 to-emerald-400 p-[2px] shadow-2xl shadow-black/40">
            <div className="relative overflow-hidden rounded-[1.9rem] bg-slate-950/90 p-5 backdrop-blur-2xl sm:p-8">
              {/* soft glowing shapes */}
              <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />

              <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
                <div className="flex items-center gap-4 sm:gap-6">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-teal-300 to-emerald-500 text-3xl font-extrabold text-slate-950 shadow-lg shadow-teal-500/40 ring-4 ring-teal-300/20 sm:h-24 sm:w-24 sm:text-5xl">
                    {first.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
                      <span className="h-px w-8 bg-teal-300" />
                      {greeting()}
                    </p>
                    <h1 className="mt-2 break-words text-[clamp(1.75rem,5vw,3.25rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-white">
                      Welcome,{" "}
                      <span className="bg-linear-to-r from-teal-200 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">{first}</span>
                    </h1>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold sm:text-sm">
                      {[user.area, user.city].filter(Boolean).length > 0 && (
                        <span className="rounded-full bg-white/10 px-3 py-1 text-slate-100 ring-1 ring-white/15">
                          📍 {[user.area, user.city].filter(Boolean).join(", ")}
                        </span>
                      )}
                      {classLevel && <span className="rounded-full bg-teal-400/15 px-3 py-1 text-teal-100 ring-1 ring-teal-300/30">🎓 {classLevel}</span>}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center sm:gap-3">
                  {[
                    ["📚", data.subjects.length, "Subjects"],
                    ["📝", tests, "Tests taken"],
                    ["🎯", `${avg}%`, "Avg. score"],
                  ].map(([icon, n, l]) => (
                    <div key={l} className="rounded-2xl bg-white/5 px-3 py-3 ring-1 ring-white/10 sm:px-5">
                      <p className="text-lg sm:text-xl">{icon}</p>
                      <p className="bg-linear-to-r from-white to-teal-200 bg-clip-text text-[clamp(1.25rem,3vw,1.9rem)] font-extrabold leading-tight text-transparent">{n}</p>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[11px]">{l}</p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="relative mt-5 rounded-2xl bg-teal-400/10 px-4 py-3 text-sm font-semibold text-teal-100 ring-1 ring-teal-300/25">
                👉 {nextStep}
              </p>
            </div>
          </div>
        </Reveal>

        {/* STEP 1: class + subjects + test (always visible) */}
        <ScrollSection
          id="tests"
          tag="Step 1"
          title={["Take", "a test"]}
          sub={`Choose your class and subjects. Each test has ${QUESTION_COUNT.eligibility} questions from your class syllabus, medium to hard, with ${TIME_PER_QUESTION} seconds for each question. Your first test in a subject sets your skill level.`}
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400">Your class</p>
          <div className="flex flex-wrap gap-2">
            {CLASS_LEVELS.map((c) => (
              <button
                key={c}
                onClick={() => setClassLevel(c)}
                className={`rounded-full px-4 py-2 text-sm font-bold ring-1 transition ${
                  classLevel === c ? "bg-cyan-500 text-white ring-cyan-200" : "bg-white/10 text-slate-200 ring-white/15 hover:bg-white/15"
                }`}
              >
                {classLevel === c ? "✓ " : ""}{c}
              </button>
            ))}
          </div>
          {classLevel && <p className="mt-2 text-xs text-slate-400">Questions will follow the {BAND_LABEL[bandOf(classLevel)]}.</p>}

          <p className="mb-3 mt-6 text-xs font-bold uppercase tracking-widest text-slate-400">Your subjects</p>
          <div className="flex flex-wrap gap-2">
            {SUBJECTS.map((s) => (
              <button
                key={s}
                onClick={() => toggleSubject(s)}
                className={`rounded-full px-4 py-2 text-sm font-bold ring-1 transition ${
                  data.subjects.includes(s) ? "bg-teal-500 text-white ring-teal-300" : "bg-white/10 text-slate-200 ring-white/15 hover:bg-white/15"
                }`}
              >
                {ICON[s] || "📘"} {s}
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
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="flex items-center gap-2 text-lg font-extrabold text-white">
                          <span className="text-xl">{ICON[s] || "📘"}</span>
                          {s}
                        </h3>
                        {level !== null && (
                          <span className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${LEVEL_STYLE[level]}`}>{LEVELS[level]}</span>
                        )}
                      </div>

                      {type ? (
                        <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-2xl bg-white/5 px-3 py-3 ring-1 ring-white/10 hover:bg-white/10">
                          <input type="checkbox" checked={on} onChange={() => toggleSelected(s)} className="h-5 w-5 accent-teal-500" />
                          <span className="text-sm font-bold text-white">
                            {type === "eligibility" ? "Eligibility test" : "Monthly test"}
                            <span className="block text-xs font-medium text-slate-400">
                              {QUESTION_COUNT[type]} questions · {TIME_PER_QUESTION}s each
                            </span>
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
                          disabled={!classLevel}
                          className="mt-3 w-full rounded-2xl bg-white/10 py-2.5 text-sm font-bold text-white transition hover:bg-white/15 disabled:opacity-40"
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
                  {!classLevel
                    ? "Choose your class first."
                    : chosen.length === 0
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
                    disabled={chosen.length === 0 || !classLevel}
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

            {/* STEP 3: all tutors for the tested subjects (3D carousel) */}
            <TutorStage
              id="tutors"
              tag="Step 3"
              title="Our tutors"
              sub={`Tutors in Itahari for ${tested.join(", ")}. Take a test in another subject to see its tutors too.`}
              items={ourTutors}
              renderItem={renderTutor}
              emptyText="No tutors for your subjects yet. Tutors who sign up will appear here."
            />

            {/* STEP 4: tutors near the student (3D carousel) */}
            <TutorStage
              id="near"
              tag="Step 4"
              title="Tutors near you"
              sub={`Tutors who teach in or near ${user.area || "you"}.`}
              items={nearTutors}
              renderItem={renderTutor}
              emptyText={`No tutors in ${user.area || "your area"} yet. See "Our tutors" above for all of Itahari.`}
            />
          </>
        )}
      </div>

      {active && (
        <TestRunner
          key={active.jobs.map((x) => x.subject + x.type).join("|")}
          jobs={active.jobs}
          classLevel={classLevel}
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
