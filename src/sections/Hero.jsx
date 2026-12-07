
import akshra from "../assets/akshra.png";
import { ArrowDown, Sparkles, ArrowUpRight } from "lucide-react";

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white">

      {/* Background Decoration */}
      <div className="absolute -top-32 -right-32 -z-10 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -z-10 h-72 w-72 rounded-full bg-sky-100/50 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">

        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-14">

          {/* Left Content */}
          <div className="max-w-xl">

            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-[#EAF3FA] px-4 py-2 text-xs sm:text-sm font-bold tracking-wide text-[#1266A8]">
              <Sparkles size={16} />
              DIGITAL ASTROLOGY EXPERIENCE
            </div>

            {/* Heading */}
            <h1 className="mt-7 text-5xl font-extrabold leading-[1.08] tracking-[-0.045em] text-[#172438] sm:text-6xl xl:text-7xl">
              Astrology,
              <br />
              <span className="bg-gradient-to-r from-[#1266A8] to-[#57A6D8] bg-clip-text text-transparent">
                reimagined.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
              Discover Aksharaworld — a custom digital platform
              featuring free AI-powered Kundali generation and
              astrology consultation services.
            </p>

            {/* Feature Badges */}
            <div className="mt-8 flex flex-wrap gap-3">

              <span className="rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-[#57A6D8] hover:bg-[#F3F8FC]">
                AI-Powered Kundali
              </span>

              <span className="rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-[#57A6D8] hover:bg-[#F3F8FC]">
                Free Generation
              </span>

            </div>

            {/* CTA */}
            <a
              href="#overview"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#1266A8] px-7 py-4 font-semibold text-white shadow-lg shadow-blue-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0e548c] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1266A8]"
            >
              Explore Case Study
              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            {/* Small Supporting Text */}
            <p className="mt-5 text-xs font-medium tracking-wide text-slate-400">
              AKSHARAWORLD · PROJECT CASE STUDY
            </p>

          </div>

          {/* Right Preview */}
          <div className="relative mx-auto w-full max-w-2xl group">

            {/* Decorative Back Layer */}
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#1266A8]/20 to-[#57A6D8]/10 rotate-2 transition-transform duration-500 group-hover:rotate-3" />

            {/* Image Card */}
            <div className="relative rounded-[2rem] border border-slate-100 bg-white p-2.5 shadow-2xl shadow-blue-900/10 transition-all duration-500 sm:p-4 group-hover:-translate-y-2 group-hover:shadow-blue-900/20">

              <div className="overflow-hidden rounded-2xl bg-[#F3F8FC]">
                <img
                  src={akshra}
                  alt="Aksharaworld website homepage preview"
                  className="block h-auto w-full object-top"
                  fetchPriority="high"
                />
              </div>

            </div>

            {/* Floating Label */}
            <div className="absolute -bottom-6 left-2 rounded-2xl border border-blue-100 bg-white/95 p-3 shadow-xl shadow-blue-900/10 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 sm:left-7 sm:p-4">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#EAF3FA] to-[#D7EBF9] text-[#1266A8]">
                  <Sparkles size={21} />
                </div>

                <div>
                  <p className="text-sm font-bold text-[#172438]">
                    AI-Powered
                  </p>
                  <p className="text-xs text-slate-500">
                    Kundali Generation
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="mt-24 flex justify-center sm:mt-28">
          <a
            href="#overview"
            className="group inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors duration-300 hover:text-[#1266A8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1266A8]"
          >
            Scroll to explore
            <ArrowDown
              size={16}
              className="transition-transform duration-300 group-hover:translate-y-1"
            />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Hero;
