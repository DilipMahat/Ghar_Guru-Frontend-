import { useState } from "react";
import { Link } from "react-router-dom";
import gharguruLogo from "../../assets/Gharguru_Logo.jpg";
import { useAuth } from "../../context/AuthContext";
import { homeFor } from "../../utils/roles";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Find Tutors", href: "/#tutors" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About Us", href: "/#about" },
];

function Navbar() {
  const [activeLink, setActiveLink] = useState("Home");
  const { user, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-950/70 shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Logo (top left) */}
        <Link to="/" className="flex shrink-0 items-center">
          <img
            src={gharguruLogo}
            alt="Gharguru"
            className="h-11 w-auto rounded-xl bg-white object-contain p-1 shadow-md sm:h-14"
          />
        </Link>

        {/* Links */}
        <ul className="hidden items-center gap-4 md:flex lg:gap-10">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setActiveLink(link.label)}
                className={`whitespace-nowrap border-b-2 pb-1 text-xs font-semibold transition sm:text-sm ${
                  activeLink === link.label
                    ? "border-teal-400 text-teal-300"
                    : "border-transparent text-slate-200 hover:text-teal-300"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side: search + Login + Sign Up (or Dashboard + Logout when logged in) */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            aria-label="Search"
            className="rounded-full p-2 text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          {user ? (
            <>
              <Link
                to={homeFor(user.role)}
                className="rounded-full bg-teal-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-teal-500 sm:px-6 sm:py-2 sm:text-sm"
              >
                Hi, {user.name.split(" ")[0]} · Dashboard
              </Link>
              <button
                onClick={signOut}
                className="rounded-full border border-white/40 px-4 py-1.5 text-xs font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 sm:px-6 sm:py-2 sm:text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full border border-white/40 px-4 py-1.5 text-xs font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 sm:px-6 sm:py-2 sm:text-sm"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="rounded-full bg-teal-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-teal-500 hover:shadow-md sm:px-6 sm:py-2 sm:text-sm"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;