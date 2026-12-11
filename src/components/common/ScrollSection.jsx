import { useEffect, useRef } from "react";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);

/**
 * A dashboard section with the same kind of scroll animation as the home hero.
 * It is tied to your scroll position (not played once), so it also plays backwards
 * when you scroll up:
 *   - the card rises, un-blurs and scales in as it enters the screen
 *   - the title lines slide in one after another, the teal line grows
 *   - when it leaves at the top it softly shrinks and dims
 *
 *   <ScrollSection id="tests" tag="Step 2" title={["Take", "a test"]} sub="...">
 */
function ScrollSection({ id, tag, title, sub, children, className = "" }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const lines = Array.from(card.querySelectorAll("[data-line]"));
    const rule = card.querySelector("[data-rule]");
    const fades = Array.from(card.querySelectorAll("[data-fade]"));
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const r = card.getBoundingClientRect();

      // enter: 0 when the top edge is at the bottom of the screen, 1 when it is 45% up
      const enter = ease(clamp((vh - r.top) / (vh * 0.45)));
      // leave: 0 normally, 1 once the bottom edge has gone 30% above the top
      const leave = clamp((vh * 0.3 - r.bottom) / (vh * 0.3));

      const scale = (0.93 + 0.07 * enter) * (1 - 0.04 * leave);
      card.style.opacity = String(clamp(enter * (1 - 0.6 * leave)));
      card.style.filter = `blur(${(1 - enter) * 8}px)`;
      card.style.transform = `translate3d(0, ${(1 - enter) * 70}px, 0) scale(${scale})`;

      lines.forEach((el, i) => {
        const p = ease(clamp(enter * 1.7 - 0.2 - i * 0.28));
        el.style.opacity = String(p);
        el.style.transform = `translate3d(${(1 - p) * -70}px, 0, 0)`;
      });
      if (rule) rule.style.transform = `scaleX(${ease(clamp(enter * 1.5))})`;
      fades.forEach((el) => {
        const p = ease(clamp(enter * 1.6 - 0.45));
        el.style.opacity = String(p);
        el.style.transform = `translate3d(0, ${(1 - p) * 24}px, 0)`;
      });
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
  }, []);

  const lines = Array.isArray(title) ? title : [title];

  return (
    <section id={id} className="scroll-mt-24">
      <div
        ref={cardRef}
        className={`rounded-[2rem] bg-slate-950/80 p-6 ring-1 ring-white/10 backdrop-blur-sm will-change-transform sm:p-8 ${className}`}
      >
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
          <span data-rule className="h-px w-8 origin-left bg-teal-300" />
          {tag}
        </p>
        <h2 className="mt-3 break-words text-[clamp(1.75rem,4.2vw,3rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-white">
          {lines.map((line) => (
            <span key={line} data-line className="block">
              {line}
            </span>
          ))}
        </h2>
        {sub && (
          <p data-fade className="mt-4 max-w-3xl text-[clamp(0.875rem,1.3vw,1.05rem)] leading-relaxed text-slate-300">
            {sub}
          </p>
        )}
        <div data-fade className="mt-6">
          {children}
        </div>
      </div>
    </section>
  );
}

export default ScrollSection;
