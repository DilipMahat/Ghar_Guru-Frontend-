import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Buttery, inertia-style scrolling (the same feel as premium sites).
 * Also makes links like "/#tutors" glide to their section.
 */
function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let raf = 0;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (event) => {
      const link = event.target.closest && event.target.closest("a[href]");
      if (!link) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname) return;

      if (url.hash) {
        const section = document.querySelector(url.hash);
        if (!section) return;
        event.preventDefault();
        lenis.scrollTo(section, { offset: -80 });
        window.history.pushState(null, "", url.hash);
      } else if (!url.search) {
        // "Home" link: glide back to the top
        event.preventDefault();
        lenis.scrollTo(0);
      }
    };

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}

export default SmoothScroll;
