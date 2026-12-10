import { useEffect, useRef } from "react";

/** Thin teal bar at the very top that fills as you scroll down the page. */
function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
      }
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

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-60 h-1">
      <div
        ref={barRef}
        className="h-full origin-left bg-linear-to-r from-teal-500 via-sky-400 to-teal-300"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

export default ScrollProgress;
