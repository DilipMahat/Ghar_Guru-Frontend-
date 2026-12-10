import Reveal from "../common/Reveal";

const features = [
  {
    icon: "👥",
    iconBg: "bg-teal-400/15",
    title: "Expert Tutors",
    description: "Learn from verified and experienced tutors.",
  },
  {
    icon: "📍",
    iconBg: "bg-amber-400/15",
    title: "Find Nearby Teachers",
    description: "Discover verified tutors in your own area, close to home.",
  },
  {
    icon: "📖",
    iconBg: "bg-emerald-400/15",
    title: "Study Resources",
    description: "Access notes, practice questions and more.",
  },
  {
    icon: "📈",
    iconBg: "bg-sky-400/15",
    title: "Track Progress",
    description: "Take tests and monitor your improvement.",
  },
];

function Features() {
  return (
    <section id="features" className="py-16">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <Reveal key={feature.title} delay={index * 120} className="h-full">
            <div className="h-full rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-lg hover:shadow-teal-500/10 hover:ring-teal-300/40">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full text-2xl ${feature.iconBg}`}
              >
                {feature.icon}
              </div>

              <h3 className="mt-4 text-xl font-bold text-white">
                {feature.title}
              </h3>

              <p className="mt-2 text-slate-300">{feature.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Features;
