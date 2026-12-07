
import {
  BrainCircuit,
  Globe2,
  MessagesSquare,
  ArrowUpRight,
  Sparkles
} from "lucide-react";

function Challenge() {
  const focusAreas = [
    {
      number: "01",
      icon: BrainCircuit,
      title: "AI-Powered Kundali",
      description:
        "Making AI-powered Kundali generation a key part of the digital experience."
    },
    {
      number: "02",
      icon: Globe2,
      title: "Free Generation",
      description:
        "Providing users with access to free Kundali generation through the website."
    },
    {
      number: "03",
      icon: MessagesSquare,
      title: "Consultation Services",
      description:
        "Bringing astrology consultation services into the same digital platform."
    }
  ];

  return (
    <section className="relative overflow-hidden bg-[#172438] py-20 sm:py-24 lg:py-28">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">

        {/* Heading */}
        <div className="max-w-3xl">

          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold tracking-widest text-blue-300">
            <Sparkles size={15} />
            PROJECT FOCUS
          </span>

          <h2 className="mt-7 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Three key elements
            <br className="hidden sm:block" />
            <span className="text-blue-300">
              shaping the experience.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            The Aksharaworld platform brings together
            AI-powered Kundali generation, free access
            and astrology consultation services.
          </p>

        </div>

        {/* Focus Cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-3">

          {focusAreas.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-300/30 hover:bg-white/[0.07] sm:p-8"
              >

                {/* Card Number */}
                <div className="flex items-center justify-between">

                  <span className="text-sm font-bold tracking-widest text-blue-300">
                    {item.number}
                  </span>

                  <ArrowUpRight
                    size={20}
                    className="text-slate-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-300"
                  />

                </div>

                {/* Icon */}
                <div className="mt-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-400/10 text-blue-300 transition-all duration-300 group-hover:bg-blue-400 group-hover:text-white">
                  <Icon size={26} />
                </div>

                {/* Content */}
                <h3 className="mt-7 text-xl font-bold text-white sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {item.description}
                </p>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#1266A8] to-[#57A6D8] transition-all duration-500 group-hover:w-full" />

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Challenge;
