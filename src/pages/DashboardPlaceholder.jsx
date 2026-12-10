import Navbar from "../components/common/Navbar";
import { useAuth } from "../context/AuthContext";

/* Temporary dashboard. Steps 5, 6 and 7 replace it with the real
   student, teacher and admin dashboards. */
const LOOK = {
  student: { icon: "📚", title: "Student Dashboard", ring: "from-teal-300 via-cyan-300 to-teal-500" },
  teacher: { icon: "🎓", title: "Teacher Dashboard", ring: "from-emerald-300 via-teal-200 to-emerald-500" },
  admin: { icon: "🛡️", title: "Admin Dashboard", ring: "from-sky-300 via-teal-300 to-sky-500" },
};

function DashboardPlaceholder({ role }) {
  const { user } = useAuth();
  const look = LOOK[role];

  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className={`rounded-[2rem] bg-linear-to-br ${look.ring} p-[2px] shadow-2xl shadow-black/40`}>
          <div className="rounded-[1.9rem] bg-slate-950/85 p-8 text-center backdrop-blur-2xl">
            <span className="text-5xl">{look.icon}</span>
            <h1 className="mt-4 text-3xl font-extrabold text-white">{look.title}</h1>
            <p className="mt-2 text-lg text-slate-300">
              Welcome, <span className="font-bold text-teal-300">{user.name}</span>!
            </p>
            <p className="mt-1 text-sm text-slate-400">
              You are logged in as <b className="text-slate-200">{user.role}</b>. This dashboard is coming soon.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default DashboardPlaceholder;
