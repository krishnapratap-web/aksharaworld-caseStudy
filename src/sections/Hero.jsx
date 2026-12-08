import { ArrowDown, ArrowUpRight } from "lucide-react";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Soft Background Colors */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#EAF3FA] opacity-80 blur-[120px]" />
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#91aac1] opacity-70 blur-[120px]" />
        <div className="absolute -left-40 bottom-[100px] h-[450px] w-[450px] rounded-full bg-[#E4F2FA] opacity-70 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Hero Content */}
        <div className="mx-auto max-w-4xl py-16 text-center sm:py-20 lg:py-24">
          {/* Eyebrow */}
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[#1266A8]" />

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1266A8]">
              Digital Utilization / Case Study
            </p>

            <span className="h-[2px] w-8 bg-[#1266A8]" />
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-[-0.04em] text-[#172438] sm:text-5xl lg:text-7xl">
            Building Aksharaworld's
            <span className="block text-[#0055FF]">Digital Experience.</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            We developed a custom website for Aksharaworld, bringing free
            AI-powered Kundali generation and astrology consultation services
            into one digital experience.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
            <a
              href="#overview"
              className="group inline-flex items-center gap-3 rounded bg-[#0055FF] px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#0e548c] hover:shadow-xl hover:shadow-blue-900/15"
            >
              Optimize Your Idea with BMDU
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
