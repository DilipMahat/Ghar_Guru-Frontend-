import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import { useAuth } from "../context/AuthContext";

function Auth({ mode }) {
  const isSignup = mode === "signup";
  const { user, signIn } = useAuth();
  const location = useLocation();
  const from = location.state?.from;

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  // Already signed in: go to the page they wanted (or home)
  if (user) return <Navigate to={from || "/"} replace />;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup && form.name.trim().length < 2) {
      return setError("Please enter your full name.");
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      return setError("Please enter a valid email address.");
    }
    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters.");
    }

    setError("");
    signIn({
      name: isSignup ? form.name.trim() : form.email.split("@")[0],
      email: form.email,
    });
  };

  const inputClass =
    "mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-slate-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-200";

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="mx-auto flex max-w-md flex-col px-6 py-14">
        <div className="rounded-3xl bg-white p-8 shadow-2xl shadow-black/40 ring-1 ring-white/20">
          <h1 className="text-3xl font-extrabold text-slate-900">
            {isSignup ? "Create your account" : "Welcome back"}
          </h1>

          {from && (
            <p className="mt-3 rounded-xl bg-teal-50 px-4 py-2 text-sm font-medium text-teal-800">
              Please {isSignup ? "sign up" : "log in"} to access this page.
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isSignup && (
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Full name
                </label>
                <input
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className={inputClass}
                />
              </div>
            )}

            <div>
              <label className="text-sm font-semibold text-slate-700">
                Email
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">
                Password
              </label>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="At least 6 characters"
                className={inputClass}
              />
            </div>

            {error && (
              <p className="text-sm font-semibold text-red-600">{error}</p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-teal-700 py-3 font-semibold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-teal-800 hover:shadow-lg"
            >
              {isSignup ? "Sign Up" : "Login"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            {isSignup ? "Already have an account?" : "New to Gharguru?"}{" "}
            <Link
              to={isSignup ? "/login" : "/signup"}
              state={location.state}
              className="font-semibold text-teal-700 hover:underline"
            >
              {isSignup ? "Login" : "Sign Up"}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Auth;
