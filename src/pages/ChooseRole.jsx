import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/common/Navbar";

/* Edit the text, links and colours of the two choices here */
const ROLES = [
  {
    key: "student",
    icon: "📚",
    title: "Sign up as a Student",
    text: "Find verified tutors near you and learn with notes, practice questions and tests.",
    points: ["Find tutors in your area", "Study notes and practice questions", "Online tests to track progress"],
    cta: "Sign up as Student",
    to: "/signup/student",
    ring: "from-teal-300 via-cyan-300 to-teal-500",
    iconBg: "from-teal-400 to-cyan-500 shadow-teal-500/40",
    dot: "bg-teal-300",
    btn: "from-teal-500 to-cyan-500 text-white shadow-teal-500/40",
  },
  {
    key: "teacher",
    icon: "🎓",
    title: "Sign up as a Teacher",
    text: "Share your knowledge, set your own fees and get students near you.",
    points: ["Set your own fees", "Students come to you", "Get a verified tutor badge"],
    cta: "Sign up as Teacher",
    to: "/signup/teacher",
    ring: "from-emerald-300 via-teal-200 to-emerald-500",
    iconBg: "from-emerald-400 to-teal-500 shadow-emerald-500/40",
    dot: "bg-emerald-300",
    btn: "from-emerald-400 to-teal-400 text-slate-950 shadow-emerald-400/40",
  },
];

function ChooseRole() {
  const location = useLocation();

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15">
            🎓 Join Gharguru
          </span>
          <h1 className="mt-5 text-4xl font-extrabold text-white sm:text-5xl">
            How do you want to{" "}
            <span className="bg-linear-to-r from-teal-300 to-sky-300 bg-clip-text text-transparent">
              join us?
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
            Choose your account type. You can always change details later.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {ROLES.map((r) => (
            <div
              key={r.key}
              className={`rounded-[2rem] bg-linear-to-br ${r.ring} p-[2px] shadow-2xl shadow-black/40 transition duration-300 hover:-translate-y-1`}
            >
              <div className="flex h-full flex-col rounded-[1.9rem] bg-slate-950/85 p-7 backdrop-blur-2xl">
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br ${r.iconBg} text-2xl shadow-lg`}>
                  {r.icon}
                </span>
                <h2 className="mt-5 text-2xl font-extrabold text-white">{r.title}</h2>
                <p className="mt-2 text-slate-300">{r.text}</p>

                <ul className="mt-5 space-y-2.5">
                  {r.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm font-medium text-slate-200">
                      <span className={`h-2 w-2 rounded-full ${r.dot}`} />
                      {p}
                    </li>
                  ))}
                </ul>

                <Link
                  to={r.to}
                  state={location.state}
                  className={`mt-7 block rounded-2xl bg-linear-to-r ${r.btn} py-3 text-center font-extrabold shadow-lg transition duration-200 hover:-translate-y-0.5`}
                >
                  {r.cta} →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-slate-300">
          Already have an account?{" "}
          <Link to="/login" state={location.state} className="font-bold text-teal-300 hover:underline">
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}

export default ChooseRole;
