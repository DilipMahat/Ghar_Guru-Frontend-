import { useEffect, useRef, useState } from "react";
import tutorPhoto from "../../assets/teacher-sample.jpeg";

// Later this list will come from your backend.
// To use a real photo: import it at the top and put it in `image`.
const tutors = [
  {
    id: 1,
    name: "Srijana Sharma",
    subjects: [
      { name: "Mathematics", topics: ["Algebra", "Calculus", "Geometry"] },
      { name: "Physics", topics: ["Mechanics", "Optics"] },
    ],
    rating: 4.9,
    reviews: "1.2k",
    experience: "8 years",
    bio: "Makes tough numerical problems simple with clear, step-by-step teaching for SEE and +2 students.",
    image: tutorPhoto,
    gradient: "from-teal-500 to-sky-500",
  },
  {
    id: 2,
    name: "Aarav Adhikari",
    subjects: [
      {
        name: "Computer Science",
        topics: ["Programming", "Databases", "Web Development"],
      },
    ],
    rating: 4.8,
    reviews: "980",
    experience: "6 years",
    bio: "Teaches programming and computer fundamentals through real projects and practical examples.",
    image: tutorPhoto,
    gradient: "from-sky-500 to-indigo-500",
  },
  {
    id: 3,
    name: "Anjali Karki",
    subjects: [
      { name: "English", topics: ["Grammar", "Essay Writing", "Speaking"] },
      { name: "Literature", topics: ["Poetry", "Novels"] },
    ],
    rating: 4.9,
    reviews: "750",
    experience: "7 years",
    bio: "Helps students improve writing, grammar and confidence in speaking with friendly one-to-one classes.",
    image: tutorPhoto,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: 4,
    name: "Bibek Thapa",
    subjects: [
      { name: "Chemistry", topics: ["Organic", "Inorganic", "Lab Practicals"] },
      { name: "Biology", topics: ["Human Biology", "Genetics"] },
    ],
    rating: 4.8,
    reviews: "640",
    experience: "5 years",
    bio: "Explains science concepts with diagrams and easy memory tricks, ideal for exam preparation.",
    image: tutorPhoto,
    gradient: "from-cyan-500 to-blue-600",
  },
];

const getInitials = (name) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("");

function TopTutors() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focusMode, setFocusMode] = useState(false); // hovering the card
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);

  const pressed = useRef(false);
  const moved = useRef(false);
  const startX = useRef(0);
  const dragXRef = useRef(0);
  const lastWheel = useRef(0);

  const total = tutors.length;

  const goNext = () => setActive((prev) => (prev + 1) % total);
  const goPrev = () => setActive((prev) => (prev - 1 + total) % total);

  // Auto-play (stops while hovering or dragging)
  useEffect(() => {
    if (paused || focusMode || dragging) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, focusMode, dragging, total]);

  // ---------- Swipe / drag (mouse + touch + pen) ----------
  const handlePointerDown = (e) => {
    pressed.current = true;
    moved.current = false;
    startX.current = e.clientX;
    dragXRef.current = 0;
  };

  const handlePointerMove = (e) => {
    if (!pressed.current) return;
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
  };

  const handlePointerEnd = () => {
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

  // Stop the profile link from opening after a swipe
  const handleClickCapture = (e) => {
    if (moved.current) {
      e.preventDefault();
      e.stopPropagation();
      moved.current = false;
    }
  };

  // Stop the browser's own "drag this link/image" behaviour
  const handleDragStart = (e) => e.preventDefault();

  // Two-finger trackpad swipe (left / right)
  const handleWheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 30) {
      const now = Date.now();
      if (now - lastWheel.current > 700) {
        lastWheel.current = now;
        if (e.deltaX > 0) goNext();
        else goPrev();
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") goNext();
    if (e.key === "ArrowLeft") goPrev();
  };

  // ---------- Slide animation (circular) ----------
  const slideState = (index) => {
    const offset = (index - active + total) % total;

    if (offset === 0) {
      return "z-10 translate-x-0 rotate-0 scale-100 blur-0 opacity-100";
    }
    if (offset === total - 1) {
      // previous card flies out to the left
      return "pointer-events-none -translate-x-28 -rotate-12 scale-75 blur-md opacity-0";
    }
    // next card waits on the right
    return "pointer-events-none translate-x-28 rotate-12 scale-75 blur-md opacity-0";
  };

  const blurOthers = focusMode
    ? "blur-sm opacity-40 saturate-50"
    : "blur-0 opacity-100";

  return (
    <section id="tutors" className="overflow-hidden py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div
          className={`text-center transition-all duration-500 lg:text-left ${blurOthers}`}
        >
          <p className="flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-wide text-teal-300 lg:justify-start">
            <span className="h-0.5 w-8 bg-teal-300" />
            Our Top Tutors
          </p>
          <h2 className="mt-3 text-4xl font-extrabold text-white">
            Learn from the Best Educators
          </h2>
        </div>

        <div
          className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_1.1fr_auto]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* LEFT: description */}
          <div
            className={`order-2 grid transition-all duration-500 lg:order-1 ${blurOthers}`}
          >
            {tutors.map((tutor, index) => (
              <div
                key={tutor.id}
                aria-hidden={index !== active}
                className={`col-start-1 row-start-1 transition-all duration-700 ease-out ${
                  index === active
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-6 opacity-0"
                }`}
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-teal-400/10 px-3 py-1 text-xs font-bold text-teal-300 ring-1 ring-teal-300/30">
                  ✔ Verified Tutor
                </span>

                <h3 className="mt-4 text-3xl font-extrabold text-white">
                  {tutor.name}
                </h3>

                <p className="mt-4 max-w-sm text-slate-300">{tutor.bio}</p>

                <div className="mt-5 flex gap-8">
                  <div>
                    <p className="text-2xl font-extrabold text-teal-300">
                      ★ {tutor.rating}
                    </p>
                    <p className="text-sm text-slate-400">
                      {tutor.reviews} reviews
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-teal-300">
                      {tutor.experience}
                    </p>
                    <p className="text-sm text-slate-400">Experience</p>
                  </div>
                </div>
              </div>
            ))}

            <a
              href="/tutors"
              draggable={false}
              className="col-start-1 row-start-2 mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-teal-600 px-7 py-3 font-semibold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-teal-500 hover:shadow-lg"
            >
              View All Tutors →
            </a>
          </div>

          {/* CENTER: swipeable card stage */}
          <div className="order-1 lg:order-2">
            <div
              className="relative mx-auto w-full max-w-sm"
              onMouseEnter={() => setFocusMode(true)}
              onMouseLeave={() => setFocusMode(false)}
            >
              {/* Moving streaks behind the card */}
              <div className="pointer-events-none absolute -inset-10 overflow-hidden">
                <div
                  className="absolute left-1/2 top-1/2 h-2 w-[160%] rounded-full bg-linear-to-r from-transparent via-teal-400/60 to-transparent transition-transform duration-1000 ease-out"
                  style={{
                    transform: `translate(-50%, -50%) rotate(-40deg) translateX(${
                      active * 30
                    }px)`,
                  }}
                />
                <div
                  className="absolute left-1/2 top-1/2 h-1 w-[140%] rounded-full bg-linear-to-r from-transparent via-sky-400/60 to-transparent transition-transform duration-1000 ease-out"
                  style={{
                    transform: `translate(-50%, -30%) rotate(-40deg) translateX(${
                      active * -30
                    }px)`,
                  }}
                />
              </div>

              {/* Swipe area */}
              <div
                tabIndex={0}
                role="group"
                aria-label="Verified tutors, swipe to change"
                onKeyDown={handleKeyDown}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerEnd}
                onPointerCancel={handlePointerEnd}
                onClickCapture={handleClickCapture}
                onDragStart={handleDragStart}
                onWheel={handleWheel}
                className={`relative z-10 select-none outline-none ${
                  dragging ? "cursor-grabbing" : "cursor-grab"
                }`}
                style={{
                  touchAction: "pan-y",
                  transform: `translateX(${dragX}px) rotate(${dragX / 40}deg)`,
                  transition: dragging
                    ? "none"
                    : "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <div
                  className={`grid transition-transform duration-500 ease-out ${
                    focusMode && !dragging ? "scale-105" : "scale-100"
                  }`}
                >
                  {tutors.map((tutor, index) => (
                    <div
                      key={tutor.id}
                      aria-hidden={index !== active}
                      className={`col-start-1 row-start-1 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${slideState(
                        index
                      )}`}
                    >
                      <div
                        className={`overflow-hidden rounded-3xl bg-slate-950/65 ring-1 ring-teal-300/25 backdrop-blur-xl transition-shadow duration-500 ${
                          focusMode
                            ? "shadow-2xl shadow-teal-400/40"
                            : "shadow-2xl shadow-black/40"
                        }`}
                      >
                        {/* Photo area (taller, so the details start lower) */}
                        <div
                          className={`relative flex h-76 items-center justify-center bg-linear-to-br ${tutor.gradient}`}
                        >
                          {tutor.image ? (
                            <img
                              src={tutor.image}
                              alt={tutor.name}
                              draggable={false}
                              className="h-full w-full object-cover object-top"
                            />
                          ) : (
                            <span className="text-8xl font-extrabold text-white/90">
                              {getInitials(tutor.name)}
                            </span>
                          )}
                          <span className="absolute left-4 top-4 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-bold text-teal-200 ring-1 ring-teal-300/40 backdrop-blur">
                            ✔ Verified
                          </span>
                        </div>

                        {/* Details */}
                        <div className="px-5 pb-6 pt-6">
                          <p className="text-sm font-semibold text-amber-300">
                            ★ {tutor.rating}{" "}
                            <span className="font-normal text-slate-400">
                              ({tutor.reviews} reviews)
                            </span>
                          </p>
                          <h4 className="mt-1 text-xl font-bold text-white">
                            {tutor.name}
                          </h4>

                          {/* Subjects + expertise in boxes */}
                          <div className="mt-4 space-y-2.5">
                            {tutor.subjects.map((subject) => (
                              <div
                                key={subject.name}
                                className="rounded-xl border border-teal-300/20 bg-teal-400/10 px-3 py-2"
                              >
                                <p className="text-sm font-bold text-teal-300">
                                  {subject.name}
                                </p>
                                <div className="mt-1.5 flex flex-wrap gap-1.5">
                                  {subject.topics.map((topic) => (
                                    <span
                                      key={topic}
                                      className="rounded-md bg-white/10 px-2 py-0.5 text-xs font-medium text-slate-200 ring-1 ring-white/10"
                                    >
                                      {topic}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>

                          <a
                            href={`/tutors/${tutor.id}`}
                            draggable={false}
                            className="mt-5 block rounded-full border-2 border-teal-300/70 py-2 text-center text-sm font-semibold text-teal-200 transition duration-200 hover:-translate-y-0.5 hover:bg-teal-500 hover:border-teal-500 hover:text-white hover:shadow-md"
                          >
                            View Profile
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Swipe hint */}
            <p
              className={`mt-6 text-center text-xs font-semibold uppercase tracking-widest text-slate-400 transition-all duration-500 ${blurOthers}`}
            >
              ← Swipe or drag →
            </p>

            {/* Arrows + dots */}
            <div
              className={`mt-3 flex items-center justify-center gap-4 transition-all duration-500 ${blurOthers}`}
            >
              <button
                onClick={goPrev}
                aria-label="Previous tutor"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-md"
              >
                ←
              </button>

              <div className="flex gap-2">
                {tutors.map((tutor, index) => (
                  <button
                    key={tutor.id}
                    onClick={() => setActive(index)}
                    aria-label={`Show ${tutor.name}`}
                    className={`h-2.5 rounded-full transition-all duration-500 ${
                      index === active
                        ? "w-8 bg-teal-400"
                        : "w-2.5 bg-white/25 hover:bg-white/45"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={goNext}
                aria-label="Next tutor"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-md"
              >
                →
              </button>
            </div>
          </div>

          {/* RIGHT: thumbnails */}
          <div
            className={`order-3 flex gap-3 overflow-x-auto p-2 transition-all duration-500 lg:flex-col lg:overflow-visible ${blurOthers}`}
          >
            {tutors.map((tutor, index) => (
              <button
                key={tutor.id}
                onClick={() => setActive(index)}
                aria-label={`Show ${tutor.name}`}
                className={`flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br text-xl font-extrabold text-white transition-all duration-300 ${
                  tutor.gradient
                } ${
                  index === active
                    ? "scale-110 shadow-lg ring-4 ring-teal-400"
                    : "opacity-60 hover:-translate-y-0.5 hover:opacity-100 hover:shadow-md"
                }`}
              >
                {tutor.image ? (
                  <img
                    src={tutor.image}
                    alt={tutor.name}
                    draggable={false}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  getInitials(tutor.name)
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TopTutors;
