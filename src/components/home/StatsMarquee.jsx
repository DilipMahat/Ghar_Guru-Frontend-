import { useEffect, useRef, useState } from "react";
import Reveal from "../common/Reveal";

// Sample numbers for now. Later these can come from your backend.
const STATS = [
  { value: 500, suffix: "+", label: "Verified tutors" },
  { value: 10000, suffix: "+", label: "Happy students" },
  { value: 50, suffix: "+", label: "Subjects covered" },
  { value: 4.9, decimals: 1, suffix: "★", label: "Average rating" },
];

const SUBJECTS_ROW_1 = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "Computer Science",
  "Nepali",
  "Accountancy",
];

const SUBJECTS_ROW_2 = [
  "Economics",
  "Social Studies",
  "Science",
  "Optional Maths",
  "Literature",
  "Geography",
  "Business Studies",
  "Environment",
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Counts up from 0 the first time it scrolls into view. */
function CountUp({ value, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(() =>
    prefersReducedMotion() ? value : 0
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const duration = 1800;
        const startTime = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          setDisplay(value * eased);
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  const text =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString("en-US");

  return (
    <span ref={ref}>
      {text}
      {suffix}
    </span>
  );
}

function MarqueeRow({ items, reverse = false }) {
  // The list is repeated twice so the loop never shows a gap
  const loop = [...items, ...items];

  return (
    <div
      className="overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
      }}
    >
      <div
        className={`gg-track flex w-max gap-3 ${
          reverse ? "gg-marquee-reverse" : "gg-marquee"
        }`}
      >
        {loop.map((subject, index) => (
          <span
            key={`${subject}-${index}`}
            className="whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-200 backdrop-blur-sm transition duration-200 hover:border-teal-300/60 hover:bg-teal-400/10 hover:text-white"
          >
            {subject}
          </span>
        ))}
      </div>
    </div>
  );
}

function StatsMarquee() {
  return (
    <section id="community" className="relative py-20">
      <style>{`
        @keyframes gg-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes gg-marquee-reverse { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        .gg-marquee { animation: gg-marquee 38s linear infinite; }
        .gg-marquee-reverse { animation: gg-marquee-reverse 44s linear infinite; }
        .gg-track:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .gg-marquee, .gg-marquee-reverse { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center">
            <p className="flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-teal-300">
              <span className="h-px w-8 bg-teal-300" />
              Our community
              <span className="h-px w-8 bg-teal-300" />
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Learning that feels like{" "}
              <span className="bg-linear-to-r from-teal-300 to-sky-300 bg-clip-text text-transparent">
                home
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-300">
              Verified tutors, teachers near you and study resources, built for
              students across Nepal.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 120} className="h-full">
              <div className="h-full rounded-3xl bg-white/5 p-6 text-center ring-1 ring-white/10 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/10 hover:ring-teal-300/40">
                <p className="bg-linear-to-r from-teal-300 to-sky-300 bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl">
                  <CountUp
                    value={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-300">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-14">
        <div className="space-y-3">
          <MarqueeRow items={SUBJECTS_ROW_1} />
          <MarqueeRow items={SUBJECTS_ROW_2} reverse />
        </div>
      </Reveal>
    </section>
  );
}

export default StatsMarquee;
