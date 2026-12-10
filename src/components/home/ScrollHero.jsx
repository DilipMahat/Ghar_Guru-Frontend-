import { useLayoutEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  SETTINGS YOU CAN TUNE                                              */
/* ------------------------------------------------------------------ */
const BASE = import.meta.env.BASE_URL;
const FRAMES = Array.from(
  { length: 4 }, // 4 photos: frame-2 to frame-5 (frame-1, 6 and 7 are not used)
  (_, i) => `${BASE}frames/frame-${i + 2}.webp`
);
const FOCUS = ["50% 50%", "50% 50%", "50% 50%", "50% 50%"]; // where each photo is anchored when cropped wide
const FRAME_ASPECT = 1; // used only to place the captions
const RUNWAY = "240svh"; // how long the scroll animation lasts (bigger = slower)
const NAV = "5rem"; // height of your navbar (h-20)
const PUSH_IN_AFTER = 2; // photo index where the camera "pushes in" (3rd -> 4th photo)
const MAX_ZOOM = 1.12; // how far the picture zooms in at the end
const ZOOM_ORIGIN = "50% 62%"; // zoom focus: the pointing hand + book

const CAPTIONS = [
  {
    tag: "01 · Verified tutors",
    title: ["Meet tutors", "you can", "trust"],
    text: "Every educator is checked, rated and ready to help you.",
  },
  {
    tag: "02 · Near you",
    title: ["Tutors", "right near", "you"],
    text: "Find verified teachers in your own area and learn close to home.",
  },
  {
    tag: "03 · Practice & excel",
    title: ["Practice", "until it", "clicks"],
    text: "Notes, practice questions and tests to track your progress.",
  },
  {
    tag: "04 · Learn from home",
    title: ["Learn", "anywhere,", "belong", "everywhere"],
    text: "Your home for better learning starts right here.",
    cta: true,
  },
];

// [start, end] of the scroll (0 to 1) in which each caption is shown
const CAPTION_RANGES = [
  [0.06, 0.26],
  [0.28, 0.5],
  [0.52, 0.74],
  [0.76, 0.95],
];

/* ------------------------------------------------------------------ */
/*  Small math helpers                                                 */
/* ------------------------------------------------------------------ */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const easeInOut = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/*  Right side of the first screen: two choices, top-right             */
/* ------------------------------------------------------------------ */
const PANEL_CARDS = [
  {
    icon: "🔎",
    title: "Request a Tutor",
    text: "Tell us the subject and your area. We find a verified tutor near you.",
    chips: ["Mathematics", "Science", "English", "+ more"],
    cta: "Request a tutor",
    ring: "from-teal-300 via-cyan-300 to-teal-500",
    iconBg: "from-teal-400 to-cyan-500 shadow-teal-500/40",
    chip: "bg-teal-400/15 text-teal-100 ring-teal-300/30",
    btn: "from-teal-500 to-cyan-500 text-white shadow-teal-500/40",
  },
  {
    icon: "🎓",
    title: "Become a Tutor",
    text: "Set your own fees, teach students near you and earn a verified badge.",
    chips: ["Your fees", "Nearby students", "Verified"],
    cta: "Become a tutor",
    ring: "from-emerald-300 via-teal-200 to-emerald-500",
    iconBg: "from-emerald-400 to-teal-500 shadow-emerald-500/40",
    chip: "bg-emerald-400/15 text-emerald-100 ring-emerald-300/30",
    btn: "from-emerald-400 to-teal-400 text-slate-950 shadow-emerald-400/40",
  },
];

function HeroPanel() {
  return (
    <div className="relative hidden justify-end lg:flex lg:self-start">
      <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl" />
      <div className="relative w-[22rem] space-y-4">
        {PANEL_CARDS.map((c) => (
          <div key={c.title} className={`rounded-3xl bg-linear-to-br ${c.ring} p-[2px] shadow-2xl shadow-black/40`}>
            <div className="rounded-[1.4rem] bg-slate-950/85 p-5 backdrop-blur-2xl">
              <div className="flex items-start gap-4">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${c.iconBg} text-xl shadow-lg`}>{c.icon}</span>
                <div>
                  <h3 className="text-lg font-extrabold text-white">{c.title}</h3>
                  <p className="mt-0.5 text-sm leading-snug text-slate-300">{c.text}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {c.chips.map((t) => (
                  <span key={t} className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${c.chip}`}>{t}</span>
                ))}
              </div>
              <a href="/signup" className={`mt-4 block rounded-2xl bg-linear-to-r ${c.btn} py-2.5 text-center text-sm font-extrabold shadow-lg transition duration-200 hover:-translate-y-0.5`}>
                {c.cta} →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScrollHero() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const [reduced] = useState(prefersReducedMotion);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const q = (sel) => stage.querySelector(sel);
    const qa = (sel) => Array.from(stage.querySelectorAll(sel));

    const card = q("[data-card]");
    const mask = q("[data-mask]");
    const zoom = q("[data-zoom]");

    const dark = q("[data-dark]");
    const glow = q("[data-glow]");
    const textEl = q("[data-text]");
    const hint = q("[data-hint]");
    const frames = qa("[data-frame]");
    const captions = qa("[data-caption]");
    const n = frames.length;

    let W = 0;
    let H = 0;
    let stickyTop = 0;
    let geo = null;
    let raf = 0;
    let running = false;
    let current = 0;
    let target = 0;

    /* ---------- Work out the size of the stage and where captions go ---------- */
    const measure = () => {
      const r = stage.getBoundingClientRect();
      W = r.width;
      H = r.height;
      stickyTop = parseFloat(getComputedStyle(stage).top) || 0;

      const desktop = window.matchMedia("(min-width: 1024px)").matches;

      // The photos fill the whole stage. This box is only used to place the captions.
      const wide = desktop && (W - H * 0.9 * FRAME_ASPECT) / 2 - 40 >= 240;
      let fw;
      let fh;
      let fy;
      if (wide) {
        fh = H * 0.9;
        fw = fh * FRAME_ASPECT;
        fy = (H - fh) / 2;
      } else {
        fh = Math.min(H * 0.58, (W - 32) / FRAME_ASPECT);
        fw = fh * FRAME_ASPECT;
        fy = H * 0.04;
      }
      const f = { x: (W - fw) / 2, y: fy, w: fw, h: fh };
      const full = { x: 0, y: 0, w: W, h: H };
      geo = { full, wide };

      // Place the captions (and size the big titles so they always fit)
      const maxChars = Math.max(
        ...CAPTIONS.flatMap((c) => c.title.map((line) => line.length))
      );
      const sideW = Math.min(440, (W - fw) / 2 - 56 - 24);

      captions.forEach((el, k) => {
        const tag = el.querySelector("[data-tag]");
        const title = el.querySelector("[data-title]");
        const lines = el.querySelectorAll("[data-line]");

        if (wide) {
          const left = k % 2 === 0 ? f.x - 56 - sideW : f.x + fw + 56;
          el.style.left = `${left}px`;
          el.style.width = `${sideW}px`;
          el.style.top = "50%";
          el.style.translate = "0 -50%";
          el.style.textAlign = "left";
          if (tag) tag.style.justifyContent = "flex-start";
          if (title) title.style.fontSize = `${clamp(sideW / (maxChars * 0.66), 30, 64)}px`;
          lines.forEach((l) => (l.style.display = "block"));
        } else {
          const capW = Math.min(W - 32, 520);
          el.style.left = `${(W - capW) / 2}px`;
          el.style.width = `${capW}px`;
          el.style.top = `${f.y + f.h + 18}px`;
          el.style.translate = "0 0";
          el.style.textAlign = "center";
          if (tag) tag.style.justifyContent = "center";
          if (title) title.style.fontSize = `${clamp(W * 0.085, 28, 44)}px`;
          lines.forEach((l) => (l.style.display = "inline"));
        }
      });
    };

    /* ---------- Draw one moment of the animation (p = 0 to 1) ---------- */
    const apply = (p) => {
      if (!geo) return;
      const { full } = geo;

      // 1. First-screen text slides away
      const t = clamp(p / 0.05);
      textEl.style.opacity = String(1 - t);
      textEl.style.transform = `translate3d(${-70 * easeOut(t)}px,0,0)`;
      textEl.style.visibility = t >= 1 ? "hidden" : "visible";

      // 2. The photos fade in and fill the whole stage
      card.style.opacity = String(smooth(clamp((p - 0.005) / 0.05)));
      card.style.left = `${full.x}px`;
      card.style.top = `${full.y}px`;
      card.style.width = `${full.w}px`;
      card.style.height = `${full.h}px`;
      mask.style.borderRadius = "0px";

      // 3. The stage turns dark, like a screening room
      const d = smooth(clamp((p - 0.05) / 0.14));
      dark.style.opacity = String(0.04 + 0.34 * d);
      glow.style.opacity = String(d);
      glow.style.transform = `translate(-50%, calc(-50% + ${(0.5 - p) * 120}px))`;

      // 4. Slow zoom
      const zt = easeInOut(clamp((p - 0.28) / 0.58));
      zoom.style.transform = `scale(${1 + (MAX_ZOOM - 1) * zt})`;

      // 5. Scrub through the 4 photos (with a push-in between the 3rd and 4th)
      const pos = clamp((p - 0.01) / 0.9) * (n - 1);
      const base = Math.floor(pos);
      // each photo rests for a moment, then swaps smoothly
      const frac = easeInOut(clamp((pos - base - 0.3) / 0.4));
      frames.forEach((img, i) => {
        const opacity = i <= base ? 1 : i === base + 1 ? frac : 0;
        let sc = 1;
        if (base === PUSH_IN_AFTER) {
          if (i === PUSH_IN_AFTER) sc = 1 + 0.12 * frac;
          if (i === PUSH_IN_AFTER + 1) sc = 0.94 + 0.06 * frac;
        }
        img.style.opacity = String(opacity);
        img.style.transform = sc === 1 ? "none" : `scale(${sc})`;
      });

      // 6. Big captions fade in and out one by one
      captions.forEach((el, k) => {
        const [a, b] = CAPTION_RANGES[k];
        const qv = (p - a) / (b - a);
        const fin = smooth(clamp(qv / 0.28));
        const fout =
          k === captions.length - 1 ? 1 : 1 - smooth(clamp((qv - 0.72) / 0.28));
        const alpha = fin * fout;
        const inner = el.firstElementChild;
        const dy = (1 - fin) * 40 - (1 - fout) * 40;
        inner.style.opacity = String(alpha);
        inner.style.transform = `translate3d(0,${dy}px,0)`;
        inner.style.filter = alpha > 0.98 ? "none" : `blur(${(1 - alpha) * 8}px)`;
        el.style.visibility = alpha < 0.01 ? "hidden" : "visible";
      });

      // 7. "Scroll" hint disappears
      if (hint) hint.style.opacity = String(1 - clamp(p / 0.05));
    };

    const readTarget = () => {
      if (reduced) return 0;
      const rect = section.getBoundingClientRect();
      const runway = section.offsetHeight - stage.offsetHeight;
      if (runway <= 0) return 0;
      return clamp((stickyTop - rect.top) / runway);
    };

    const tick = () => {
      current += (target - current) * 0.2;
      if (Math.abs(target - current) < 0.0004) current = target;
      apply(current);
      if (current !== target) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const onScroll = () => {
      target = readTarget();
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const onResize = () => {
      measure();
      target = readTarget();
      current = target;
      apply(current);
    };

    // First draw (before the browser paints, so nothing jumps)
    measure();
    target = readTarget();
    current = target;
    apply(current);

    // Reduced motion: show one still frame, no animation
    if (reduced) {
      frames.forEach((img, i) => {
        img.style.opacity = i <= 2 ? "1" : "0";
      });
      return undefined;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(stage);

    // Load every frame early so scrubbing is smooth
    FRAMES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      aria-label="Gharguru introduction"
      className="relative"
      style={{
        height: reduced
          ? `calc(100svh - ${NAV})`
          : `calc(100svh - ${NAV} + ${RUNWAY})`,
      }}
    >
      <div
        ref={stageRef}
        className="sticky top-20 overflow-hidden"
        style={{ height: `calc(100svh - ${NAV})`, minHeight: 520 }}
      >
        {/* Dark cinematic backdrop (fades in as you scroll) */}
        <div
          data-dark
          className="absolute inset-0 opacity-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, #0b2530 0%, #020617 72%)",
          }}
        />
        <div
          data-glow
          className="absolute left-1/2 top-1/2 rounded-full bg-teal-500/25 opacity-0 blur-3xl"
          style={{
            width: "min(80vw, 80vh)",
            height: "min(80vw, 80vh)",
            transform: "translate(-50%, -50%)",
          }}
        />

        {/* The photos (full background) */}
        <div data-card className="pointer-events-none absolute z-10">
          <div
            data-mask
            className="absolute inset-0 overflow-hidden bg-slate-950"
            style={{ borderRadius: 0 }}
          >
            <div
              data-zoom
              className="absolute inset-0"
              style={{
                transformOrigin: ZOOM_ORIGIN,
                willChange: "transform",
                filter: "brightness(1.08) contrast(1.05) saturate(1.1)",
              }}
            >
              {FRAMES.map((src, i) => (
                <img
                  key={src}
                  data-frame
                  src={src}
                  alt={i === 0 ? "A tutor guiding a student through a lesson" : ""}
                  aria-hidden={i !== 0}
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{
                    zIndex: i,
                    opacity: i === 0 ? 1 : 0,
                    objectPosition: FOCUS[i] || "50% 50%",
                  }}
                />
              ))}
            </div>
            {/* soft shading so the captions stay readable on top of the photo */}
            <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-slate-950/65 via-transparent to-slate-950/65" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-slate-950/80 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1/5 bg-linear-to-b from-slate-950/55 to-transparent" />
          </div>
        </div>

        {/* First-screen text */}
        <div
          data-text
          className="pointer-events-none absolute inset-0 z-20 flex items-start pt-6 lg:items-center lg:pt-0"
        >
          <div className="pointer-events-auto mx-auto w-full max-w-7xl px-4 sm:px-6 lg:grid lg:grid-cols-2 lg:gap-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15 sm:px-4 sm:py-2 sm:text-sm">
                🎓 Learn • Practice • Excel
              </span>

              <h1 className="mt-4 text-[2rem] font-extrabold leading-tight text-white sm:mt-6 sm:text-5xl lg:text-6xl">
                Your Home for
                <span className="block bg-linear-to-r from-teal-300 to-sky-300 bg-clip-text text-transparent">
                  Better Learning
                </span>
              </h1>

              <p className="mt-3 line-clamp-2 max-w-md text-sm text-slate-300 sm:mt-6 sm:line-clamp-none sm:text-lg">
                Find expert tutors near you and access study resources — all
                in one place.
              </p>

              <div className="mt-5 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
                <a
                  href="#tutors"
                  className="rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-teal-500 hover:shadow-lg sm:px-7 sm:py-3 sm:text-base"
                >
                  Find a Tutor →
                </a>
                <a
                  href="#features"
                  className="rounded-full border-2 border-white/70 px-5 py-2.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-md sm:px-7 sm:py-3 sm:text-base"
                >
                  Explore Features
                </a>
              </div>

              <div className="mt-8 hidden items-center gap-3 sm:flex">
                <div className="flex -space-x-3">
                  {["bg-teal-500", "bg-sky-500", "bg-amber-400", "bg-rose-400"].map(
                    (color) => (
                      <span
                        key={color}
                        className={`h-9 w-9 rounded-full border-2 border-slate-950 ${color}`}
                      />
                    )
                  )}
                </div>
                <p className="text-sm font-semibold text-slate-200">
                  Trusted by 10,000+ students
                </p>
              </div>
            </div>

            {/* Right side of the first screen: Request a tutor / Become a tutor */}
            <HeroPanel />
          </div>
        </div>

        {/* Big captions that appear while you scroll */}
        {CAPTIONS.map((c) => (
          <div
            key={c.tag}
            data-caption
            className="pointer-events-none invisible absolute z-30"
          >
            <div className="text-white will-change-transform">
              <p
                data-tag
                className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-teal-300"
              >
                <span className="h-px w-8 bg-teal-300" />
                {c.tag}
              </p>

              <h2
                data-title
                className="mt-3 font-extrabold uppercase leading-[0.95] tracking-tight"
                style={{ fontSize: 36 }}
              >
                {c.title.map((line) => (
                  <span key={line} data-line className="block">
                    {line}{" "}
                  </span>
                ))}
              </h2>

              <p className="mt-3 text-sm text-slate-300 sm:text-base">
                {c.text}
              </p>

              {c.cta && (
                <div className="pointer-events-auto mt-5">
                  <a
                    href="#tutors"
                    className="inline-flex items-center rounded-full bg-white px-7 py-3 text-sm font-bold text-slate-950 shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-sky-100 hover:shadow-xl"
                  >
                    Find a Tutor →
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Scroll hint (desktop) */}
        <div
          data-hint
          className="pointer-events-none absolute inset-x-0 bottom-3 z-20 hidden flex-col items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-400 lg:flex"
        >
          <span>Scroll</span>
          <span className="animate-bounce text-base">↓</span>
        </div>
      </div>
    </section>
  );
}

export default ScrollHero;