
import { motion } from "framer-motion";
import Reveal from "../components/Reveal";
import {
  Search,
  PenTool,
  Code2,
  MonitorSmartphone,
  ArrowUpRight,
} from "lucide-react";

const ease = [0.16, 1, 0.3, 1];

const steps = [
  {
    number: "01",
    title: "Understanding",
    subtitle: "Research & Planning",
    description:
      "We started by understanding Aksharaworld's services, platform goals, and the needs of its visitors.",
    icon: Search,
    color: "#55A8FF",
  },
  {
    number: "02",
    title: "Experience Design",
    subtitle: "Structure & User Journey",
    description:
      "We organized the key services into a clear website structure with a simple and accessible user journey.",
    icon: PenTool,
    color: "#A78BFA",
  },
  {
    number: "03",
    title: "Development",
    subtitle: "Building the Experience",
    description:
      "We developed the website experience and brought together its important features in one digital platform.",
    icon: Code2,
    color: "#E879C4",
  },
  {
    number: "04",
    title: "Responsive Delivery",
    subtitle: "Across Every Screen",
    description:
      "We focused on a consistent experience across desktop and mobile screen sizes.",
    icon: MonitorSmartphone,
    color: "#65C9D8",
  },
];

function Approach() {
  return (
    <section
      id="development-approach"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#08090D] px-5 py-24 text-white sm:px-8 lg:min-h-[760px] lg:px-16 lg:py-20"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-[#08090D]" />

      {/* Ambient glows */}
      <motion.div
        animate={{
          x: [0, 35, 0],
          y: [0, 25, 0],
          opacity: [0.22, 0.35, 0.22],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-[#1266A8]/30 blur-[150px]"
      />

      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, 35, 0],
          opacity: [0.15, 0.28, 0.15],
        }}
        transition={{
          duration: 17,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-[#7952B3]/25 blur-[160px]"
      />

      <div className="pointer-events-none absolute -bottom-48 left-1/3 h-[350px] w-[500px] rounded-full bg-[#D946A8]/10 blur-[150px]" />

      {/* Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Heading */}
        <div className="mb-16 text-center lg:mb-20">
          <Reveal direction="up">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#55A8FF]" />
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/60">
                05 / Development Approach
              </span>
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.15}>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              From Concept to{" "}
              <span className="bg-gradient-to-r from-[#55A8FF] via-[#A78BFA] to-[#E879C4] bg-clip-text text-transparent">
                Digital Experience.
              </span>
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/50 sm:text-base">
              A structured approach helped us turn Aksharaworld's requirements
              into a connected and accessible digital platform.
            </p>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line - desktop */}
          <div className="absolute left-[12.5%] right-[12.5%] top-[31px] hidden h-px bg-white/10 lg:block" />

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1.6, ease }}
            className="absolute left-[12.5%] right-[12.5%] top-[31px] hidden h-px origin-left bg-gradient-to-r from-[#55A8FF] via-[#A78BFA] to-[#E879C4] lg:block"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <Reveal
                  key={step.number}
                  direction="up"
                  delay={index * 0.16}
                >
                  <motion.div
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.4, ease }}
                    className="group relative h-full rounded-2xl border border-white/[0.09] bg-white/[0.035] p-6 transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.065] lg:min-h-[300px] lg:p-7"
                  >
                    {/* Number and icon */}
                    <div className="mb-9 flex items-center justify-between">
                      <span className="text-sm font-medium tracking-[0.15em] text-white/35">
                        {step.number}
                      </span>

                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] transition-all duration-500 group-hover:scale-110"
                        style={{
                          color: step.color,
                          boxShadow: `0 0 25px ${step.color}15`,
                        }}
                      >
                        <Icon size={22} strokeWidth={1.7} />
                      </div>
                    </div>

                    {/* Content */}
                    <p
                      className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em]"
                      style={{ color: step.color }}
                    >
                      {step.subtitle}
                    </p>

                    <h3 className="mb-4 text-xl font-semibold text-white">
                      {step.title}
                    </h3>

                    <p className="text-sm leading-7 text-white/45">
                      {step.description}
                    </p>

                    {/* Bottom accent */}
                    <div
                      className="absolute bottom-0 left-6 right-6 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background: `linear-gradient(to right, transparent, ${step.color}, transparent)`,
                      }}
                    />
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Closing line */}
        <Reveal direction="up" delay={0.35}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-4">
            <span className="text-sm text-white/50">
              Every stage focused on one goal:
            </span>

            <span className="inline-flex items-center gap-2 text-sm font-medium text-white">
              A better digital experience
              <ArrowUpRight size={16} className="text-[#A78BFA]" />
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Approach;
