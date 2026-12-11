import { useEffect, useRef, useState } from "react";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const HUES = [172, 265, 320, 200, 28, 150]; // teal, violet, pink, blue, orange, green glow per card
const SMOKE = [
  { x: 4, y: 40, s: 34, c: "rgba(168,85,247,.55)" },
  { x: 62, y: 30, s: 36, c: "rgba(236,72,153,.5)" },
  { x: 36, y: 55, s: 30, c: "rgba(20,184,166,.5)" },
  { x: 70, y: 60, s: 28, c: "rgba(251,146,60,.42)" },
  { x: 14, y: 68, s: 26, c: "rgba(59,130,246,.5)" },
];
const NAV = 80; // height of the sticky navbar (5rem)
const STEP_VH = 55; // how much scrolling moves from one tutor to the next

/*
  3D TUTOR CAROUSEL (scroll animation).
  The section pins on the screen while you scroll. The tutor cards float in 3D:
  the one in front is big and sharp, the others tilt back, shrink and blur.
  Scrolling (or the arrows / dots / clicking a side card) brings the next tutor forward.

    <TutorStage id="tutors" tag="Step 3" title="Our tutors" sub="..." items={list} renderItem={(t) => <TutorCard ... />} />
*/
function TutorStage({ id, tag, title, sub, items, renderItem, emptyText }) {
  const secRef = useRef(null);
  const drag = useRef({ x: 0, y: 0, moved: false }); // swipe tracking
  const [tilt, setTilt] = useState({ x: 0, y: 0 }); // mouse parallax
  const [active, setActive] = useState(0); // fractional: 1.5 is half way between card 1 and card 2
  const [wide, setWide] = useState(typeof window === "undefined" ? true : window.innerWidth >= 640);
  const [still, setStill] = useState(false); // reduced-motion: no pinning
  const n = items.length;
  const pinned = n > 1 && !still;

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!pinned) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const sec = secRef.current;
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      const scrollable = r.height - (window.innerHeight - NAV);
      const p = clamp((NAV - r.top) / Math.max(1, scrollable));
      setActive(p * (n - 1));
      setWide(window.innerWidth >= 640);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pinned, n]);

  const goTo = (idx) => {
    const sec = secRef.current;
    if (!sec || !pinned) return;
    const top = sec.getBoundingClientRect().top + window.scrollY;
    const scrollable = sec.offsetHeight - (window.innerHeight - NAV);
    window.scrollTo({ top: top - NAV + scrollable * (idx / (n - 1)), behavior: "smooth" });
  };

  const current = Math.round(active);
  const moving = Math.abs(active - current); // 0 when a card is settled, up to 0.5 mid-move
  const spacing = wide ? 340 : 190;

  const header = (
    <div className="px-5 pt-6 sm:px-8 sm:pt-8">
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
        <span className="h-px w-8 bg-teal-300" />
        {tag}
      </p>
      <h2 className="mt-2 text-[clamp(1.75rem,4.2vw,3rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-white">{title}</h2>
      {sub && <p className="mt-2 max-w-3xl text-[clamp(0.85rem,1.3vw,1rem)] text-slate-300">{sub}</p>}
    </div>
  );

  /* No tutors yet */
  if (n === 0) {
    return (
      <section id={id} className="scroll-mt-24">
        <div className="rounded-[2rem] bg-slate-950/80 pb-8 ring-1 ring-white/10 backdrop-blur-sm">
          {header}
          <p className="mx-5 mt-6 rounded-2xl bg-white/5 p-5 text-sm text-slate-300 ring-1 ring-white/10 sm:mx-8">{emptyText}</p>
        </div>
      </section>
    );
  }

  /* One tutor, or reduced motion: simple row of cards, no pinning */
  if (!pinned) {
    return (
      <section id={id} className="scroll-mt-24">
        <div className="rounded-[2rem] bg-slate-950/80 pb-8 ring-1 ring-white/10 backdrop-blur-sm">
          {header}
          <div className="mt-6 flex flex-wrap justify-center gap-5 px-5 sm:px-8">
            {items.map((it, i) => (
              <div key={it.id ?? i} className="h-[30rem] w-[min(24rem,88vw)]">{renderItem(it)}</div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      ref={secRef}
      className="scroll-mt-24"
      style={{ height: `calc(100vh - ${NAV}px + ${(n - 1) * STEP_VH}vh)` }}
    >
      <style>{`
        @keyframes tutorFloat { 0%,100% { transform: translateY(0) scale(1); opacity: .2 } 50% { transform: translateY(-30px) scale(1.5); opacity: 1 } }
        @keyframes tutorBob { 0%,100% { transform: translateY(0) rotateZ(0deg) } 50% { transform: translateY(-12px) rotateZ(.9deg) } }
        @keyframes tutorSmoke { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(24px,-18px) scale(1.18) } }
      `}</style>

      <div
        className="sticky overflow-hidden rounded-[2rem] bg-[#04050f]/95 ring-1 ring-white/10"
        style={{ top: NAV + 8, height: `calc(100vh - ${NAV + 24}px)`, minHeight: 520 }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setTilt({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 });
        }}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        {/* colourful smoke + sparkles floating behind the cards, like the reference video */}
        <div className="pointer-events-none absolute inset-0">
          {SMOKE.map((c, k) => (
            <div
              key={k}
              className="absolute rounded-full blur-3xl"
              style={{
                left: `${c.x}%`,
                top: `${c.y}%`,
                width: `${c.s}%`,
                height: `${c.s * 1.3}%`,
                background: `radial-gradient(closest-side, ${c.c}, transparent)`,
                opacity: 0.55,
                animation: `tutorSmoke ${9 + k * 1.3}s ease-in-out ${k * -1.7}s infinite`,
              }}
            />
          ))}
          {Array.from({ length: 34 }).map((_, k) => (
            <span
              key={k}
              className="absolute rounded-full"
              style={{
                width: k % 4 === 0 ? 3 : 2,
                height: k % 4 === 0 ? 3 : 2,
                background: SMOKE[k % SMOKE.length].c.replace(/[\d.]+\)$/, "1)"),
                left: `${(k * 53) % 100}%`,
                top: `${15 + ((k * 37) % 78)}%`,
                animation: `tutorFloat ${3.5 + (k % 5)}s ease-in-out ${(k % 7) * 0.5}s infinite`,
              }}
            />
          ))}
        </div>

        <div className="relative flex h-full flex-col">
          {header}

          {/* the 3D stage: cards float in space, the active one flies to the front */}
          <div
            className="relative flex-1 select-none"
            style={{ perspective: "1100px", perspectiveOrigin: "50% 50%", touchAction: "pan-y" }}
            onPointerDown={(e) => {
              drag.current = { x: e.clientX, y: e.clientY, moved: false };
            }}
            onPointerMove={(e) => {
              if (Math.abs(e.clientX - drag.current.x) > 10) drag.current.moved = true;
            }}
            onPointerUp={(e) => {
              const dx = e.clientX - drag.current.x;
              const dy = e.clientY - drag.current.y;
              // swipe left = next tutor, swipe right = previous tutor
              if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) goTo(clamp(current + (dx < 0 ? 1 : -1), 0, n - 1));
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateY(${tilt.x * 5}deg) rotateX(${-tilt.y * 4}deg)`,
                transition: "transform .5s ease-out",
              }}
            >
              {items.map((it, i) => {
                const off = i - active;
                const a = Math.abs(off);
                if (a > 3) return null;
                const front = a < 0.5;
                const sgn = off < 0 ? -1 : 1;
                const k = Math.min(a, 1.6);
                // every card has its own height / tilt so they look scattered in space, not in a flat row
                const wob = Math.sin(i * 2.1 + 0.7);
                const wob2 = Math.cos(i * 1.7 + 0.3);
                const x = off * spacing * (1 + (a > 1 ? 0.05 : 0));
                const y = (wob * 46 - sgn * 10) * k + (a < 1 ? 0 : wob2 * 20);
                const z = -Math.min(a, 2.5) * 260 + (a < 0.5 ? (0.5 - a) * 40 : 0);
                const rotY = -clamp(off, -1.5, 1.5) * 38;
                const rotX = (wob2 * 9 - 3) * k;
                const rotZ = wob * 7 * k;
                const scale = 1 + (a < 0.5 ? (0.5 - a) * 0.05 : 0) - Math.min(a, 2) * 0.1;
                const blur = Math.min(a, 2) * 3 + moving * 9;
                const opacity = clamp(1 - Math.max(0, a - 0.2) * 0.32, 0.18, 1);
                const hue = HUES[i % HUES.length];
                return (
                  <div
                    key={it.id ?? i}
                    onClick={() => !front && !drag.current.moved && goTo(i)}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      width: wide ? "24rem" : "min(19rem, 78vw)",
                      height: "min(31rem, 86%)",
                      transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${scale})`,
                      filter: `blur(${blur}px) saturate(${1 + moving * 0.6})`,
                      opacity,
                      zIndex: 100 - Math.round(a * 10),
                      cursor: front ? "default" : "pointer",
                      willChange: "transform, filter, opacity",
                      transition: "filter .25s ease-out",
                    }}
                  >
                    {/* continuous gentle floating */}
                    <div
                      className="relative h-full w-full rounded-[1.6rem]"
                      style={{
                        animation: `tutorBob ${5 + (i % 3)}s ease-in-out ${i * -1.1}s infinite`,
                        boxShadow: `0 40px 90px -30px hsla(${hue},95%,62%,${front ? 0.65 : 0.35}), 0 0 0 1px hsla(${hue},90%,75%,.25)`,
                        pointerEvents: front ? "auto" : "none",
                      }}
                    >
                      {renderItem(it)}
                      {/* glass sheen on top of the card */}
                      <div
                        className="pointer-events-none absolute inset-0 rounded-[1.6rem]"
                        style={{
                          background: `linear-gradient(120deg, hsla(${hue},95%,80%,.22) 0%, transparent 38%, transparent 70%, hsla(${(hue + 60) % 360},95%,70%,.16) 100%)`,
                          mixBlendMode: "screen",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* controls */}
          <div className="flex items-center justify-between gap-3 px-5 pb-4 sm:px-8 sm:pb-5">
            <p className="text-xs font-semibold text-slate-400">
              {current + 1} / {n} · <span className="hidden sm:inline">swipe, scroll or use the arrows to browse tutors</span>
              <span className="sm:hidden">swipe to browse</span>
            </p>
            <div className="flex items-center gap-2">
              {items.map((it, k) => (
                <button
                  key={it.id ?? k}
                  aria-label={`Show tutor ${k + 1}`}
                  onClick={() => goTo(k)}
                  className={`h-2 rounded-full transition-all ${k === current ? "w-6 bg-teal-300" : "w-2 bg-white/25 hover:bg-white/50"}`}
                />
              ))}
              <button
                aria-label="Previous tutor"
                onClick={() => goTo(Math.max(0, current - 1))}
                disabled={current === 0}
                className="ml-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 font-bold text-white ring-1 ring-white/15 transition hover:bg-white/20 disabled:opacity-30"
              >
                ←
              </button>
              <button
                aria-label="Next tutor"
                onClick={() => goTo(Math.min(n - 1, current + 1))}
                disabled={current === n - 1}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 font-bold text-white ring-1 ring-white/15 transition hover:bg-white/20 disabled:opacity-30"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TutorStage;
