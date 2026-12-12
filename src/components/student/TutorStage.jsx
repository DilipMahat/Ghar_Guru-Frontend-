import { useEffect, useRef, useState } from "react";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const HUES = [172, 265, 320, 200, 28, 150]; // glow colour of each card
const SMOKE = [
  { x: 4, y: 40, s: 34, c: "rgba(168,85,247,.55)" },
  { x: 62, y: 30, s: 36, c: "rgba(236,72,153,.5)" },
  { x: 36, y: 55, s: 30, c: "rgba(20,184,166,.5)" },
  { x: 70, y: 60, s: 28, c: "rgba(251,146,60,.42)" },
  { x: 14, y: 68, s: 26, c: "rgba(59,130,246,.5)" },
];

/*
  3D TUTOR CAROUSEL, swipe only (the page scrolls normally).
  Cards float in 3D space like the reference video: the front one is big and sharp,
  the others sit behind, tilted and blurred. Swipe / drag the card left or right (or use the
  arrows, dots or arrow keys) to bring the next tutor forward.
  When the pointer is on the front card (or you are dragging) everything else blurs and fades,
  so the card is the main character, like the Top Tutors section on the home page.

    <TutorStage id="tutors" tag="Step 3" title="Our tutors" sub="..." items={list} renderItem={(t) => <TutorCard ... />} />
*/
function TutorStage({ id, tag, title, sub, items, renderItem, emptyText }) {
  const [active, setActive] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [hover, setHover] = useState(false);
  const [burst, setBurst] = useState(false); // short extra blur while a card flies in
  const [tilt, setTilt] = useState({ x: 0, y: 0 }); // mouse parallax
  const [wide, setWide] = useState(typeof window === "undefined" ? true : window.innerWidth >= 640);

  const pressed = useRef(false);
  const moved = useRef(false);
  const startX = useRef(0);
  const dragXRef = useRef(0);
  const lastWheel = useRef(0);
  const first = useRef(true);

  const n = items.length;
  const index = n ? Math.min(active, n - 1) : 0;
  const spacing = wide ? 330 : 185;
  const focus = hover || dragging; // the front card is "the main character"

  const goTo = (i) => setActive(clamp(i, 0, n - 1));
  const goNext = () => goTo(index + 1);
  const goPrev = () => goTo(index - 1);

  useEffect(() => {
    const onResize = () => setWide(window.innerWidth >= 640);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // a little extra blur each time a new card flies to the front (like the video)
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return undefined;
    }
    setBurst(true);
    const t = setTimeout(() => setBurst(false), 380);
    return () => clearTimeout(t);
  }, [index]);

  /* ---------- swipe / drag (mouse + touch + pen) ---------- */
  const onDown = (e) => {
    if (n < 2) return;
    pressed.current = true;
    moved.current = false;
    startX.current = e.clientX;
    dragXRef.current = 0;
  };
  const onMove = (e) => {
    if (pressed.current) {
      const dx = e.clientX - startX.current;
      if (!moved.current && Math.abs(dx) > 6) {
        moved.current = true;
        setDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          /* ignore */
        }
      }
      if (moved.current) {
        dragXRef.current = dx;
        setDragX(dx);
      }
    }
    if (e.pointerType === "mouse") {
      const r = e.currentTarget.getBoundingClientRect();
      setTilt({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 });
    }
  };
  const onEnd = () => {
    if (!pressed.current) return;
    pressed.current = false;
    if (moved.current) {
      if (dragXRef.current < -50) goNext();
      else if (dragXRef.current > 50) goPrev();
    }
    setDragging(false);
    setDragX(0);
    dragXRef.current = 0;
  };
  // do not press a button (like "Request tutor") by accident at the end of a swipe
  const onClickCapture = (e) => {
    if (moved.current) {
      e.preventDefault();
      e.stopPropagation();
      moved.current = false;
    }
  };
  // two-finger trackpad swipe (sideways only, normal page scrolling is never touched)
  const onWheel = (e) => {
    if (n > 1 && Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 30) {
      const now = Date.now();
      if (now - lastWheel.current > 700) {
        lastWheel.current = now;
        if (e.deltaX > 0) goNext();
        else goPrev();
      }
    }
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") goNext();
    if (e.key === "ArrowLeft") goPrev();
  };

  const dim = focus ? "blur-sm opacity-40 saturate-50" : "blur-0 opacity-100";

  const header = (
    <div className={`px-5 pt-6 transition-all duration-500 sm:px-8 sm:pt-8 ${dim}`}>
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
        <span className="h-px w-8 bg-teal-300" />
        {tag}
      </p>
      <h2 className="mt-2 break-words text-[clamp(1.75rem,4.2vw,3rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-white">{title}</h2>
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

  // position of the carousel: whole number when settled, fractional while the finger drags
  const pos = clamp(index - dragX / spacing, -0.35, n - 0.65);
  const moving = Math.abs(pos - Math.round(pos));

  return (
    <section id={id} className="scroll-mt-24">
      <style>{`
        @keyframes tutorFloat { 0%,100% { transform: translateY(0) scale(1); opacity: .2 } 50% { transform: translateY(-30px) scale(1.5); opacity: 1 } }
        @keyframes tutorBob { 0%,100% { transform: translateY(0) rotateZ(0deg) } 50% { transform: translateY(-12px) rotateZ(.9deg) } }
        @keyframes tutorSmoke { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(24px,-18px) scale(1.18) } }
      `}</style>

      <div className="relative overflow-hidden rounded-[2rem] bg-[#04050f]/95 pb-5 ring-1 ring-white/10">
        {/* colourful smoke + sparkles floating behind the cards, like the reference video */}
        <div className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${focus ? "opacity-60" : "opacity-100"}`}>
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

        <div className="relative">
          {header}

          {/* the 3D stage: swipe it */}
          <div
            tabIndex={0}
            role="group"
            aria-label="Tutors, swipe to change"
            onKeyDown={onKeyDown}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onEnd}
            onPointerCancel={onEnd}
            onPointerLeave={() => setTilt({ x: 0, y: 0 })}
            onClickCapture={onClickCapture}
            onDragStart={(e) => e.preventDefault()}
            onWheel={onWheel}
            className={`relative mt-2 h-[35rem] select-none outline-none sm:h-[37rem] ${n > 1 ? (dragging ? "cursor-grabbing" : "cursor-grab") : ""}`}
            style={{ perspective: "1100px", perspectiveOrigin: "50% 50%", touchAction: "pan-y" }}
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
                const off = i - pos;
                const a = Math.abs(off);
                if (a > 3) return null;
                const front = a < 0.5;
                const sgn = off < 0 ? -1 : 1;
                const k = Math.min(a, 1.6);
                // every card has its own height / tilt, so they look scattered in space, not in a flat row
                const wob = Math.sin(i * 2.1 + 0.7);
                const wob2 = Math.cos(i * 1.7 + 0.3);
                const x = off * spacing * (1 + (a > 1 ? 0.05 : 0));
                const y = (wob * 46 - sgn * 10) * k + (a < 1 ? 0 : wob2 * 20);
                const z = -Math.min(a, 2.5) * 260 + (front ? (0.5 - a) * 40 : 0);
                const rotY = -clamp(off, -1.5, 1.5) * 38;
                const rotX = (wob2 * 9 - 3) * k;
                const rotZ = wob * 7 * k;
                const zoom = front && focus ? 1.05 : 1; // the focused card grows a little
                const scale = (1 + (front ? (0.5 - a) * 0.05 : 0) - Math.min(a, 2) * 0.1) * zoom;
                const blur = Math.min(a, 2) * 3 + moving * 9 + (burst ? 6 : 0) + (!front && focus ? 4 : 0);
                const opacity = clamp(1 - Math.max(0, a - 0.2) * 0.32, 0.18, 1) * (!front && focus ? 0.45 : 1);
                const hue = HUES[i % HUES.length];
                return (
                  <div
                    key={it.id ?? i}
                    onClick={() => !front && !moved.current && goTo(i)}
                    onMouseEnter={() => front && setHover(true)}
                    onMouseLeave={() => front && setHover(false)}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      width: wide ? "24rem" : "min(19rem, 78vw)",
                      height: "31rem",
                      transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${scale})`,
                      filter: `blur(${blur}px) saturate(${1 + moving * 0.6})`,
                      opacity,
                      zIndex: 100 - Math.round(a * 10),
                      cursor: front ? "inherit" : "pointer",
                      willChange: "transform, filter, opacity",
                      transition: dragging ? "none" : "transform .75s cubic-bezier(.22,1,.36,1), filter .5s ease-out, opacity .5s ease-out",
                    }}
                  >
                    {/* continuous gentle floating */}
                    <div
                      className="relative h-full w-full rounded-[1.75rem]"
                      style={{
                        animation: `tutorBob ${5 + (i % 3)}s ease-in-out ${i * -1.1}s infinite`,
                        boxShadow: `0 40px 90px -30px hsla(${hue},95%,62%,${front ? (focus ? 0.9 : 0.65) : 0.35}), 0 0 0 1px hsla(${hue},90%,75%,.25)`,
                        pointerEvents: front ? "auto" : "none",
                        transition: "box-shadow .5s",
                      }}
                    >
                      {renderItem(it)}
                      {/* glass sheen on top of the card */}
                      <div
                        className="pointer-events-none absolute inset-0 rounded-[1.75rem]"
                        style={{
                          background: `linear-gradient(120deg, hsla(${hue},95%,80%,.2) 0%, transparent 38%, transparent 70%, hsla(${(hue + 60) % 360},95%,70%,.14) 100%)`,
                          mixBlendMode: "screen",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {n > 1 && (
            <div className={`transition-all duration-500 ${dim}`}>
              <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400">← Swipe or drag →</p>
              <div className="mt-3 flex items-center justify-center gap-4">
                <button
                  onClick={goPrev}
                  disabled={index === 0}
                  aria-label="Previous tutor"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 disabled:opacity-30"
                >
                  ←
                </button>
                <div className="flex items-center gap-2">
                  {items.map((it, k) => (
                    <button
                      key={it.id ?? k}
                      onClick={() => goTo(k)}
                      aria-label={`Show tutor ${k + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-500 ${k === index ? "w-8 bg-teal-400" : "w-2.5 bg-white/25 hover:bg-white/45"}`}
                    />
                  ))}
                </div>
                <button
                  onClick={goNext}
                  disabled={index === n - 1}
                  aria-label="Next tutor"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 disabled:opacity-30"
                >
                  →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default TutorStage;