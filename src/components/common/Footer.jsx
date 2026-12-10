import { Link } from "react-router-dom";
import gharguruLogo from "../../assets/Gharguru_Logo.jpg";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Find Tutors", href: "/#tutors" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About Us", href: "/#about" },
];

const resources = [
  { label: "Study Notes", to: "/study-notes" },
  { label: "Practice Questions", to: "/practice-questions" },
  { label: "Online Tests", to: "/online-tests" },
  { label: "FAQs", to: "/faqs" },
];

const socials = [
  {
    name: "YouTube",
    href: "#",
    icon: (
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
    ),
  },
  {
    name: "Discord",
    href: "#",
    icon: (
      <path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.2.5a18 18 0 0 0-6.4 0L8.6 3a19.8 19.8 0 0 0-4.9 1.4C.6 9-.2 13.5.2 18a19.9 19.9 0 0 0 6 3l1.3-2.1a13 13 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12 0l.5.4a13 13 0 0 1-2 1l1.3 2.1a19.9 19.9 0 0 0 6-3c.5-5.2-.8-9.7-3.5-13.6zM8 15.3c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.1 1.1 2.1 2.4-.9 2.4-2.1 2.4zm8 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.1 1.1 2.1 2.4-.9 2.4-2.1 2.4z" />
    ),
  },
  {
    name: "Facebook",
    href: "#",
    icon: (
      <path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z" />
    ),
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="17.5" cy="6.5" r="1.2" />
      </>
    ),
  },
];

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/70 text-white backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr_1fr]">
        {/* Brand */}
        <div>
          <Link
            to="/"
            className="inline-block rounded-2xl bg-white p-2 shadow-md"
          >
            <img
              src={gharguruLogo}
              alt="Gharguru"
              className="h-20 w-auto object-contain"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-slate-300">
            Learn Anywhere, Belong Everywhere
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-bold">Quick Links</h4>
          <ul className="mt-4 space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-slate-300 transition hover:text-teal-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources (Study Notes, Practice Questions, Online Tests need an account) */}
        <div>
          <h4 className="text-sm font-bold">Resources</h4>
          <ul className="mt-4 space-y-2.5">
            {resources.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="text-sm text-slate-300 transition hover:text-teal-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Get In Touch */}
        <div>
          <h4 className="text-sm font-bold">Get In Touch</h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="flex items-center gap-3">
              <span aria-hidden="true">✉️</span>
              <a
                href="mailto:hello@gharguru.com"
                className="transition hover:text-teal-300"
              >
                hello@gharguru.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden="true">📞</span>
              <a
                href="tel:+9779812345678"
                className="transition hover:text-teal-300"
              >
                +977 9812345678
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden="true">📍</span>
              <span>Kathmandu, Nepal</span>
            </li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h4 className="text-sm font-bold">Follow Us</h4>
          <div className="mt-4 flex gap-3">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition duration-200 hover:-translate-y-0.5 hover:bg-teal-600 hover:shadow-lg"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 bg-black/30">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-sm text-slate-300 sm:flex-row">
          <p>© {new Date().getFullYear()} Gharguru. All rights reserved.</p>
          <p>
            Built with <span className="text-red-500">♥</span> for learners
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
