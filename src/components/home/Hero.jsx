import heroTeacher from "../../assets/hero-teacher.jpg";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-sky-100 via-sky-50 to-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-4 px-4 py-10 sm:gap-8 sm:px-6 md:py-20 lg:gap-10">
        {/* Left: text */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1.5 text-xs font-semibold text-slate-800 sm:px-4 sm:py-2 sm:text-sm">
            🎓 Learn • Practice • Excel
          </span>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:mt-6 sm:text-5xl lg:text-6xl">
            Your Home for
            <span className="block bg-linear-to-r from-teal-700 to-teal-500 bg-clip-text text-transparent">
              Better Learning
            </span>
          </h1>

          <p className="mt-4 max-w-md text-sm text-slate-700 sm:mt-6 sm:text-lg">
            Find expert tutors, join live classes, and access study resources
            — all in one place.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
            <a
              href="#tutors"
              className="rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-teal-800 sm:px-7 sm:py-3 sm:text-base"
            >
              Find a Tutor →
            </a>
            <a
              href="#features"
              className="rounded-full border-2 border-slate-800 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-white sm:px-7 sm:py-3 sm:text-base"
            >
              Explore Features
            </a>
          </div>

          <div className="mt-6 flex items-center gap-3 sm:mt-8">
            <div className="flex -space-x-3">
              {["bg-teal-500", "bg-sky-500", "bg-amber-400", "bg-rose-400"].map(
                (color, i) => (
                  <span
                    key={i}
                    className={`h-7 w-7 rounded-full border-2 border-white sm:h-9 sm:w-9 ${color}`}
                  />
                )
              )}
            </div>
            <p className="text-xs font-semibold text-slate-800 sm:text-sm">
              Trusted by 10,000+ students
            </p>
          </div>
        </div>

        {/* Right: hero picture (teacher cards will be placed on top of this) */}
        <div className="relative flex items-center justify-center">
          {/* Teal glow behind the photo */}
          <div className="absolute h-40 w-40 rounded-full bg-teal-200/60 blur-2xl sm:h-72 sm:w-72 lg:h-104 lg:w-104" />

          <img
            src={heroTeacher}
            alt="Teacher helping students learn"
            className="relative z-10 h-56 w-full max-w-xl rounded-3xl object-cover shadow-2xl sm:h-80 lg:h-105"
          />

          {/* Teacher cards will go here later (absolute, z-20) */}
        </div>
      </div>
    </section>
  );
}

export default Hero;