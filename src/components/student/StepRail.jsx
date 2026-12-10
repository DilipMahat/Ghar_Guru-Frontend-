import { useEffect, useState } from "react";

/* Small step list on the right edge (wide screens only). Shows where you are and jumps to a section. */
function StepRail({ steps }) {
  const [active, setActive] = useState(steps[0].id);

  useEffect(() => {
    const onScroll = () => {
      let cur = steps[0].id;
      steps.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) cur = s.id;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [steps]);

  return (
    <nav aria-label="Dashboard steps" className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 2xl:flex">
      {steps.map((s, i) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="group flex items-center gap-3"
        >
          <span className={`text-xs font-bold uppercase tracking-widest transition ${active === s.id ? "text-teal-300 opacity-100" : "text-slate-400 opacity-0 group-hover:opacity-100"}`}>
            {s.label}
          </span>
          <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-extrabold ring-1 transition ${active === s.id ? "bg-teal-400 text-slate-950 ring-teal-200" : "bg-slate-950/70 text-slate-300 ring-white/20"}`}>
            {i + 1}
          </span>
        </a>
      ))}
    </nav>
  );
}

export default StepRail;
