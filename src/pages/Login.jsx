import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import { fieldClass, PasswordInput } from "../components/auth/PasswordField";
import { useAuth } from "../context/AuthContext";
import { isEmail, isPhone } from "../utils/validate";

function Login() {
  const { login } = useAuth();
  const location = useLocation();

  const [form, setForm] = useState({ id: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!isEmail(form.id) && !isPhone(form.id)) {
      return setError("Enter your email address or your 98XXXXXXXX mobile number.");
    }
    if (!form.password) return setError("Please enter your password.");

    setError("");
    setBusy(true);
    const res = await login(form.id, form.password);
    setBusy(false);
    // On success the page changes by itself (GuestRoute sends the user to their dashboard)
    if (!res.ok) setError(res.error);
  };

  const label = "text-sm font-semibold text-slate-200";

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="mx-auto max-w-md px-4 py-12 sm:py-16">
        <div className="rounded-[2rem] bg-linear-to-br from-teal-300 via-cyan-300 to-emerald-400 p-[2px] shadow-2xl shadow-black/40">
          <div className="rounded-[1.9rem] bg-slate-950/85 p-6 backdrop-blur-2xl sm:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-teal-400 to-cyan-500 text-2xl shadow-lg shadow-teal-500/40">
                👋
              </span>
              <div>
                <h1 className="text-2xl font-extrabold text-white">Welcome back</h1>
                <p className="text-sm text-slate-300">Log in to continue to Gharguru.</p>
              </div>
            </div>

            {location.state?.from && (
              <p className="mt-5 rounded-xl bg-teal-400/10 px-4 py-2.5 text-sm font-medium text-teal-100 ring-1 ring-teal-300/30">
                Please log in to open that page.
              </p>
            )}

            <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
              <div>
                <label className={label}>Email or mobile number</label>
                <input
                  name="id"
                  value={form.id}
                  onChange={set}
                  placeholder="you@example.com or 98XXXXXXXX"
                  autoComplete="username"
                  className={`${fieldClass} mt-1`}
                />
              </div>

              <div>
                <label className={label}>Password</label>
                <div className="mt-1">
                  <PasswordInput
                    name="password"
                    value={form.password}
                    onChange={set}
                    placeholder="Your password"
                    autoComplete="current-password"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="rounded-xl bg-rose-500/10 px-4 py-2.5 text-sm font-semibold text-rose-300 ring-1 ring-rose-400/30">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-2xl bg-linear-to-r from-teal-500 to-cyan-500 py-3 font-extrabold text-white shadow-lg shadow-teal-500/40 transition duration-200 hover:-translate-y-0.5 disabled:opacity-60"
              >
                {busy ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-300">
              New to Gharguru?{" "}
              <Link to="/signup" state={location.state} className="font-bold text-teal-300 hover:underline">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Login;