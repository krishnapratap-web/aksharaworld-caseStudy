
import Reveal from "../components/Reveal";

function Overview() {
  const details = [
    {
      number: "01",
      title: "AI-Powered Kundali",
      description:
        "An AI-powered Kundali experience integrated into the website.",
    },
    {
      number: "02",
      title: "Free Kundali Generation",
      description: "A dedicated experience for generating Kundalis online.",
    },
    {
      number: "03",
      title: "Astrology Consultation",
      description:
        "Access to astrology consultation services through the platform.",
    },
  ];

  return (
    <section
      id="overview"
      className="relative flex min-h-screen items-center overflow-hidden bg-white py-5 lg:h-screen lg:min-h-[700px] lg:py-8"
    >
      {/* Background Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Top Right Glow */}
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-[#ad8ac2] opacity-80 blur-[130px]" />

        {/* Bottom Left Glow */}
        <div className="absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-[#94aebd] opacity-80 blur-[130px]" />

        {/* Center Highlight */}
        <div className="absolute left-1/2 top-1/2 h-[350px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F3F8FC] opacity-70 blur-[120px]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Main Content */}
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-20">

          {/* Left Content */}
          <div>
            <Reveal direction="left">
              <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#172438] sm:text-5xl lg:text-6xl">
                About
                <span className="block text-[#0055FF]">
                  Akshara World.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 lg:text-lg">
                Aksharaworld is a custom digital platform that brings AI-powered
                Kundali generation and astrology consultation services together
                in one accessible online experience.
              </p>
            </Reveal>

            {/* Project Information */}
            <Reveal delay={0.25}>
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Client
                  </p>
                  <p className="mt-2 text-base font-bold text-[#172438]">
                    Aksharaworld
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Project Type
                  </p>
                  <p className="mt-2 text-base font-bold text-[#172438]">
                    Custom Website
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Content */}
          <div className="space-y-4">

            {/* Feature Cards */}
            {details.map((item, index) => (
              <Reveal
                key={item.number}
                delay={index * 0.2}
                direction="right"
              >
                <div className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-[#1266A8]/40 hover:shadow-[0_12px_35px_-18px_rgba(18,102,168,0.25)] sm:p-7">
                  <div className="flex items-start gap-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3FA] text-sm font-bold text-[#0055FF] transition-colors duration-300 group-hover:bg-[#1266A8] group-hover:text-white">
                      {item.number}
                    </span>

                    <div>
                      <h3 className="text-lg font-bold text-[#172438] sm:text-xl">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}

            {/* Industry Detail */}
            <Reveal delay={0.3}>
              <div className="flex items-center justify-between border-t border-slate-200 pt-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Industry
                </span>

                <span className="text-sm font-semibold text-[#172438]">
                  Astrology & Spiritual Services
                </span>
              </div>
            </Reveal>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Overview;
