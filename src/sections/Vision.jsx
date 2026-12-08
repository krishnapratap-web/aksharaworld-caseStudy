
import { motion } from "framer-motion";
import Reveal from "../components/Reveal";
import {
  BrainCircuit,
  Sparkles,
  MessagesSquare,
  MonitorSmartphone,
  ArrowUpRight,
  Workflow,
} from "lucide-react";

const solutions = [
  {
    number: "01",
    title: "AI-Powered Kundali Generation",
    description:
      "Integrated an AI-powered Kundali generation experience, making it easier for visitors to explore their Kundali online.",
    icon: BrainCircuit,
    tag: "AI-POWERED EXPERIENCE",
  },
  {
    number: "02",
    title: "Accessible Astrology Services",
    description:
      "Brought Kundali generation and astrology consultation together, creating one destination for essential astrology services.",
    icon: MessagesSquare,
    tag: "CONNECTED SERVICES",
  },
  {
    number: "03",
    title: "Unified Digital Experience",
    description:
      "Created a consistent and intuitive website experience that adapts across desktop and mobile devices.",
    icon: MonitorSmartphone,
    tag: "RESPONSIVE EXPERIENCE",
  },
];

const ease = [0.16, 1, 0.3, 1];

function Vision() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#08090D] py-20 text-white lg:min-h-[850px]">

      {/* Solid Navy Background */}
      <div className="pointer-events-none absolute inset-0 bg-[#08090D]" />

      {/* Blue Glow - Top Left */}
      <motion.div
        animate={{
          x: [0, 35, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 -top-32 h-[500px] w-[500px] rounded-full bg-[#1266A8]/30 blur-[150px]"
      />

      {/* Purple Glow - Right */}
      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-40 top-1/4 h-[500px] w-[500px] rounded-full bg-[#7952B3]/20 blur-[160px]"
      />

      {/* Pink Glow - Bottom */}
      <motion.div
        animate={{
          x: [0, 25, 0],
          y: [0, -25, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -bottom-48 left-1/3 h-[450px] w-[450px] rounded-full bg-[#D946A8]/15 blur-[150px]"
      />

      {/* Subtle Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Section Header */}
        <Reveal direction="up">
          <div className="mb-14">

            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#75BDF2]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8FCDF8]">
                04 / Our Solutions
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">

              <h2 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[62px]">
                Turning Ideas Into
                <span className="block bg-gradient-to-r from-[#8BD0FF] via-[#75BDF2] to-[#D99BEF] bg-clip-text text-transparent">
                  Digital Solutions.
                </span>
              </h2>

              <p className="max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
                BMDU brought essential astrology services together through
                a custom digital platform, making Kundali generation and
                consultation more accessible through one online destination.
              </p>

            </div>
          </div>
        </Reveal>

        {/* Solution Cards */}
        <div className="grid gap-5 md:grid-cols-3">

          {solutions.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.number}
                direction="up"
                delay={index * 0.18}
              >
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.5, ease }}
                  className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl sm:p-7"
                >

                  {/* Card Ambient Glow */}
                  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#1266A8]/15 blur-[70px] transition-all duration-700 group-hover:bg-[#7952B3]/25" />

                  <div className="relative">

                    {/* Card Number */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold tracking-[0.2em] text-[#8FCDF8]">
                        SOLUTION / {item.number}
                      </span>

                      <ArrowUpRight
                        size={19}
                        className="text-slate-500 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#D99BEF]"
                      />
                    </div>

                    {/* Icon */}
                    <div className="mt-9 flex h-14 w-14 items-center justify-center rounded-xl border border-[#75BDF2]/20 bg-gradient-to-br from-[#1266A8]/30 to-[#7952B3]/20 text-[#A7D9FF] transition-all duration-500 group-hover:border-[#D99BEF]/40 group-hover:scale-105">
                      <Icon size={27} strokeWidth={1.6} />
                    </div>

                    {/* Card Content */}
                    <h3 className="mt-7 min-h-[60px] text-xl font-semibold leading-snug tracking-tight text-white">
                      {item.title}
                    </h3>

                    <p className="mt-4 min-h-[100px] text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>

                    {/* Bottom Label */}
                    <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-5">
                      <Sparkles size={14} className="text-[#D99BEF]" />
                      <span className="text-[10px] font-semibold tracking-[0.15em] text-[#AFCFF0]">
                        {item.tag}
                      </span>
                    </div>

                  </div>
                </motion.div>
              </Reveal>
            );
          })}

        </div>

        {/* Closing Statement */}
        <Reveal direction="up" delay={0.45}>
          <div className="mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-[#75BDF2]/20 bg-gradient-to-r from-[#1266A8]/15 via-[#7952B3]/10 to-[#D946A8]/10 p-6 sm:flex-row sm:items-center sm:px-8">

            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-[#A7D9FF]">
                <Workflow size={22} />
              </div>

              <div>
                <p className="text-base font-semibold text-white">
                  One Platform. Multiple Possibilities.
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  A connected digital destination for astrology services.
                </p>
              </div>
            </div>

            <span className="text-xs font-semibold tracking-[0.18em] text-[#D5B2F1]">
              BUILT BY BMDU
            </span>

          </div>
        </Reveal>

      </div>
    </section>
  );
}

export default Vision;
