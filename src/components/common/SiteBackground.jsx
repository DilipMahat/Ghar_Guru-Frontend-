import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const BASE = import.meta.env.BASE_URL;
const VIDEO_WEBM = `${BASE}bg/bg.webm`;
const VIDEO_MP4 = `${BASE}bg/bg.mp4`;
const POSTER = `${BASE}bg/bg-poster.webp`;

/* -------- Settings you can tune -------- */
const VIDEO_OPACITY = 1;
const VIDEO_PAGES = ["/"]; // pages that show the video (Login, Sign Up etc. stay plain dark)
const HIDE_OVER = "#tutors"; // the video fades out behind this section (tutor cards) // how visible the background video is (0 to 1)
const DUST_COUNT = 44; // floating light particles (0 = none)

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);

/**
 * One fixed layer behind the whole website:
 *  - the dark teal colour of the hero section
 *  - a looping video made from your 4 tutor + student photos
 *    (already blurred and colour-graded inside the video file, so it is light on the browser)
 *  - soft glowing lights and a little floating dust
 */
function SiteBackground() {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const { pathname } = useLocation();
  const showVideo = VIDEO_PAGES.includes(pathname);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!root || !canvas || !video) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    const layer = root.querySelector("[data-layer]");
    const blobs = Array.from(root.querySelectorAll("[data-blob]"));

    let W = window.innerWidth;
    let H = window.innerHeight;
    let raf = 0;
    let lastY = window.scrollY;
    let boost = 0;
    let smoothFade = 0;
    let smoothY = 0;
    let playing = false;

    const dust = Array.from({ length: DUST_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.6,
      a: 0.12 + Math.random() * 0.4,
      vy: 0.01 + Math.random() * 0.03,
      vx: (Math.random() - 0.5) * 0.012,
      ph: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Only play the video while it can actually be seen (saves battery)
    const setPlaying = (want) => {
      if (reduced) return;
      if (want && !playing) {
        playing = true;
        const result = video.play();
        if (result && result.catch) result.catch(() => (playing = false));
      } else if (!want && playing) {
        playing = false;
        video.pause();
      }
    };

    const draw = (time) => {
      raf = requestAnimationFrame(draw);

      const y = window.scrollY;

      // Target visibility: on only for chosen pages, and off while the tutor cards are on screen
      let target = showVideo ? 1 : 0;
      const sec = showVideo ? document.querySelector(HIDE_OVER) : null;
      if (sec) {
        const r = sec.getBoundingClientRect();
        const cover = clamp((Math.min(r.bottom, H) - Math.max(r.top, 0)) / (H * 0.6));
        target = 1 - smooth(cover);
      }
      smoothFade += (target - smoothFade) * 0.07;
      smoothY += (y - smoothY) * 0.08;

      setPlaying(smoothFade > 0.02);

      layer.style.opacity = String(VIDEO_OPACITY * smoothFade);
      // gentle parallax: the video drifts slower than the page
      layer.style.transform = `translate3d(0, ${-smoothY * 0.03}px, 0) scale(1.08)`;

      // scroll speed makes the dust rush past
      const speed = Math.abs(y - lastY);
      lastY = y;
      boost += (Math.min(speed, 80) - boost) * 0.1;

      const t = reduced ? 0 : time;
      blobs.forEach((b, i) => {
        const bx = Math.sin(t * 0.00005 + i * 2.1) * 90;
        const by = Math.cos(t * 0.00004 + i * 1.7) * 60;
        b.style.transform = `translate3d(${bx}px, ${by}px, 0)`;
      });

      ctx.clearRect(0, 0, W, H);
      if (!reduced) {
        dust.forEach((d) => {
          d.y -= d.vy * (0.016 + boost * 0.006);
          d.x += d.vx * 0.016 + Math.sin(time * 0.0004 + d.ph) * 0.00008;
          if (d.y < -0.05) {
            d.y = 1.05;
            d.x = Math.random();
          }
          if (d.x < -0.05) d.x = 1.05;
          if (d.x > 1.05) d.x = -0.05;
          ctx.globalAlpha = d.a * (0.5 + 0.5 * Math.sin(time * 0.001 + d.ph));
          ctx.fillStyle = "#99f6e4";
          ctx.beginPath();
          ctx.arc(d.x * W, d.y * H, d.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      }
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      video.pause();
    };
  }, [showVideo]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ background: "#020617" }}
    >
      {/* Dark teal colour (same as the hero) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, #0b2530 0%, #020617 72%)",
        }}
      />

      {/* Background video: your 4 photos, people moving continuously */}
      <div
        data-layer
        className="absolute inset-0 opacity-0"
        style={{ willChange: "transform, opacity" }}
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          poster={POSTER}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
        >
          <source src={VIDEO_WEBM} type="video/webm" />
          <source src={VIDEO_MP4} type="video/mp4" />
        </video>
      </div>

      {/* Soft glowing lights */}
      <div
        data-blob
        className="absolute -left-40 top-1/4 h-120 w-120 rounded-full bg-teal-500/15 blur-3xl"
      />
      <div
        data-blob
        className="absolute -right-40 top-1/2 h-136 w-136 rounded-full bg-sky-500/10 blur-3xl"
      />

      {/* Floating dust */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Vignette keeps the text readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(2,6,23,0) 0%, rgba(2,6,23,0.05) 70%, rgba(2,6,23,0.4) 100%), linear-gradient(to bottom, rgba(2,6,23,0.2), rgba(2,6,23,0) 30%, rgba(2,6,23,0.12))",
        }}
      />
    </div>
  );
}

export default SiteBackground;
