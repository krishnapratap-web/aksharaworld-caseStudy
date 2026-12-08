
import { motion } from "framer-motion";
import Reveal from "../components/Reveal";
import {
  Globe2,
  Sparkles,
  ArrowUpRight,
  MonitorSmartphone,
  BrainCircuit,
  MessageCircle,
  Layers3,
} from "lucide-react";

const ease = [0.16, 1, 0.3, 1];

const impactMetrics = [
  {
    value: "01",
    label: "Unified Platform",
    description:
      "A central digital destination for Aksharaworld services.",
    icon: Globe2,
    color: "#55A8FF",
  },
  {
    value: "02",
    label: "Core Services",
    description:
      "Kundali generation and astrology consultation together.",
    icon: Layers3,
    color: "#B18AFF",
  },
  {
    value: "AI",
    label: "Powered Kundali",
    description:
      "An AI-powered Kundali generation experience.",
    icon: BrainCircuit,
    color: "#E879C4",
  },
];

const services = [
  {
    number: "01",
    title: "Free AI Kundali Generation",
    description:
      "An online experience that allows visitors to generate their Kundali through the website.",
    icon: BrainCircuit,
    color: "#55A8FF",
  },
  {
    number: "02",
    title: "Astrology Consultation",
    description:
      "A dedicated digital destination for visitors looking for astrology consultation services.",
    icon: MessageCircle,
    color: "#D18BEE",
  },
];

function ProjectImpact() {
  return (
    <section
      id="project-impact"
      className="relative overflow-hidden bg-[#08090D] px-5 py-24 text-white sm:px-8 lg:px-16 lg:py-28"
    >
      {/* Main Background */}
      <div className="pointer-events-none absolute inset-0 bg-[#08090D]" />

      {/* Blue Ambient Glow */}
      <motion.div
        animate={{
          x: [0, 35, 0],
          y: [0, 25, 0],
          opacity: [0.18, 0.3, 0.18],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-[#1266A8]/30 blur-[160px]"
      />

      {/* Purple Ambient Glow */}
      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, 30, 0],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-40 top-1/4 h-[450px] w-[450px] rounded-full bg-[#7952B3]/25 blur-[160px]"
      />

      {/* Pink Ambient Glow */}
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[400px] w-[500px] rounded-full bg-[#D946A8]/15 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <Reveal direction="up">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#55A8FF]" />

              <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/60">
                07 / Project Impact
              </span>
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.15}>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-6xl">
              Turning Digital Presence Into
              <br />

              <span className="bg-gradient-to-r from-[#55A8FF] via-[#A78BFA] to-[#E879C4] bg-clip-text text-transparent">
                Business Opportunities.
              </span>
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/50 sm:text-base">
              BMDU brought Aksharaworld's key astrology services
              together through a custom digital platform, making
              them accessible through one online destination.
            </p>
          </Reveal>
        </div>

        {/* Main Impact Statement */}
        <Reveal direction="up">
          <div className="relative mb-10 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#1266A8]/15 via-[#7952B3]/10 to-[#D946A8]/10 p-7 sm:p-10 lg:p-12">

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">

              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8DBEFF]">
                  The BMDU Contribution
                </span>

                <h3 className="mt-4 max-w-2xl text-2xl font-semibold leading-tight sm:text-3xl lg:text-4xl">
                  From Individual Services
                  <span className="text-white/50">
                    {" "}to One Connected Digital Experience.
                  </span>
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/50">
                  We created a central online destination where
                  visitors can discover Aksharaworld's Kundali
                  generation and astrology consultation services.
                </p>
              </div>

              <div className="flex justify-center lg:justify-end">
                <div className="flex h-40 w-40 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] shadow-[0_0_80px_rgba(85,168,255,0.12)]">

                  <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border border-[#A78BFA]/30">
                    <Globe2 size={29} className="text-[#8DBEFF]" />

                    <span className="mt-2 text-[10px] font-semibold uppercase tracking-widest text-white/60">
                      One Platform
                    </span>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </Reveal>

        {/* Project Highlights */}
        <div className="mb-20 grid gap-5 md:grid-cols-3">

          {impactMetrics.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.label}
                direction="up"
                delay={index * 0.15}
              >
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.4, ease }}
                  className="group h-full rounded-2xl border border-white/10 bg-white/[0.035] p-7 transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.065]"
                >

                  <div className="mb-7 flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-widest text-white/40">
                      Project Highlight
                    </span>

                    <Icon
                      size={21}
                      style={{ color: item.color }}
                    />
                  </div>

                  <div className="mb-3 text-4xl font-semibold text-white">
                    {item.value}
                  </div>

                  <h3 className="text-base font-semibold text-white">
                    {item.label}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/40">
                    {item.description}
                  </p>

                </motion.div>
              </Reveal>
            );
          })}

        </div>


        {/* Final Gradient CTA */}
        <Reveal direction="up" delay={0.2}>
          <div className="relative mt-6 overflow-hidden rounded-[32px] border border-white/10 px-5 py-11 text-center sm:px-10 sm:py-14 lg:py-18">

            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1266A8]/30 via-[#7952B3]/25 to-[#D946A8]/30" />

            {/* Blue Glow */}
            <motion.div
              animate={{
                x: [0, 40, 0],
                y: [0, -20, 0],
                opacity: [0.35, 0.55, 0.35],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-20 -top-32 h-[350px] w-[350px] rounded-full bg-[#55A8FF]/35 blur-[120px]"
            />

            {/* Pink Glow */}
            <motion.div
              animate={{
                x: [0, -35, 0],
                y: [0, 25, 0],
                opacity: [0.25, 0.45, 0.25],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-20 -bottom-32 h-[400px] w-[400px] rounded-full bg-[#D946A8]/30 blur-[130px]"
            />

            {/* CTA Content */}
            <div className="relative z-10 mx-auto max-w-3xl">

              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md">
                <Sparkles size={25} className="text-white" />
              </div>

              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/75">
                Your Idea Could Be Next
              </span>

              <h3 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Have a Vision?
                <br />
                Let's Build It
                <span className="text-white/65"> Together.</span>
              </h3>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                From concept to creation, BMDU helps transform
                business ideas into meaningful digital experiences
                through strategy, design, and technology.
              </p>

              <a
                href="/contact"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#172438] shadow-xl shadow-black/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
              >
                Start Your Project With BMDU
                <ArrowUpRight size={18} />
              </a>

              <p className="mt-6 text-xs tracking-wide text-white/55">
                Let's create something meaningful together.
              </p>

            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}

export default ProjectImpact;
