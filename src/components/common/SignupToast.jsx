import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

/* "Account created" message shown on the home page after sign-up */
function SignupToast() {
  const location = useLocation();
  const [show, setShow] = useState(false);
  const from = location.state?.from;

  useEffect(() => {
    if (location.pathname === "/" && location.state?.signedUp) {
      setShow(true);
      window.history.replaceState({}, ""); // so it does not come back on refresh
      const t = setTimeout(() => setShow(false), 9000);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [location]);

  if (!show) return null;
  return (
    <div className="fixed right-4 top-24 z-[60] w-[min(22rem,calc(100vw-2rem))] rounded-2xl bg-linear-to-br from-emerald-300 via-teal-200 to-emerald-500 p-[2px] shadow-2xl shadow-black/40">
      <div className="rounded-[0.95rem] bg-slate-950 p-4">
        <p className="font-extrabold text-white">🎉 Account created!</p>
        <p className="mt-1 text-sm text-slate-300">Please log in with your email or phone and your new password.</p>
        <div className="mt-3 flex gap-2">
          <Link to="/login" state={from ? { from } : undefined} onClick={() => setShow(false)} className="rounded-full bg-teal-500 px-4 py-1.5 text-sm font-bold text-white hover:bg-teal-400">
            Login
          </Link>
          <button onClick={() => setShow(false)} className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold text-slate-200 hover:bg-white/20">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default SignupToast;
