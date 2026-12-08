
import Reveal from "../components/Reveal";
import { Layers, Sparkles, MonitorSmartphone } from "lucide-react";

function Challenge() {
  const challenges = [
    {
      number: "01",
      icon: Layers,
      title: "A Unified Platform",
      description:
        "Bringing Kundali generation and astrology consultation together instead of making users navigate separate service experiences.",
    },
    {
      number: "02",
      icon: Sparkles,
      title: "Simplifying Kundali Generation",
      description:
        "Making the Kundali generation experience accessible through a clear, straightforward digital journey powered by AI.",
    },
    {
      number: "03",
      icon: MonitorSmartphone,
      title: "A Consistent User Experience",
      description:
        "Creating an intuitive experience that works smoothly across desktop and mobile devices.",
    },
  ];

  return (
    <section
      id="challenge"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#F3F8FC] py-8 lg:h-screen lg:min-h-[700px] lg:py-6"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#DCEEFF] opacity-70 blur-[130px]" />

        <div className="absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-[#E4F2FA] opacity-80 blur-[130px]" />

        <div className="absolute left-1/2 top-1/2 h-[350px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-60 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

        {/* Section Label */}
        <Reveal>
          <div className="mb-14 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#0055FF]" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0055FF]">
              03 / Understanding the Challenge
            </p>
          </div>
        </Reveal>

        {/* Main Content */}
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* Left Content */}
          <div className="lg:sticky lg:top-28">
            <Reveal direction="left">
              <h2 className="max-w-xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#172438] sm:text-5xl lg:text-6xl">
                Turning Traditional Astrology Into
                <span className="block text-[#0055FF]">
                  A Seamless Digital Experience.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-7 max-w-lg text-base leading-8 text-slate-600 lg:text-lg">
                Astrology services often involve multiple steps, from
                accessing Kundali details to connecting with an astrologer.
                Aksharaworld needed a unified digital experience that could
                simplify this journey, make Kundali generation more accessible,
                and bring its astrology services together through one platform.
              </p>
            </Reveal>

            <Reveal delay={0.35}>
              <div className="mt-10 flex items-center gap-3">
                <span className="h-10 w-1 rounded-full bg-[#0055FF]" />
                <p className="max-w-sm text-sm font-semibold leading-6 text-[#172438]">
                  More than just a website, the vision was to create a connected
                  digital destination for astrology services.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Challenge Cards */}
          <div className="space-y-5">
            {challenges.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.number}
                  direction="right"
                  delay={index * 0.2}
                >
                  <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-[0_15px_45px_-35px_rgba(23,36,56,0.25)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#1266A8]/40 hover:shadow-[0_20px_45px_-25px_rgba(18,102,168,0.22)] sm:p-8">

                    {/* Card Number */}
                    <span className="absolute right-7 top-5 text-5xl font-extrabold text-[#1266A8]/[0.06] transition-colors duration-500 group-hover:text-[#1266A8]/[0.12]">
                      {item.number}
                    </span>

                    <div className="relative flex items-start gap-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF3FA] text-[#0055FF] transition-all duration-500 group-hover:bg-[#1266A8] group-hover:text-white">
                        <Icon size={22} strokeWidth={1.8} />
                      </div>

                      <div className="max-w-md">
                        <h3 className="text-lg font-bold text-[#172438] sm:text-xl">
                          {item.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Accent */}
                    <div className="mt-7 h-[2px] w-10 rounded-full bg-[#1266A8]/30 transition-all duration-500 group-hover:w-20 group-hover:bg-[#1266A8]" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Challenge;
