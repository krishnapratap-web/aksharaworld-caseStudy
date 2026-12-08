
import { motion } from "framer-motion";
import Reveal from "../components/Reveal";
import {
  Code2,
  Server,
  Database,
  Palette,
  ArrowUpRight,
} from "lucide-react";

const ease = [0.16, 1, 0.3, 1];

const technologyGroups = [
  {
    number: "01",
    title: "Frontend",
    description: "The visual layer of the digital experience.",
    icon: Code2,
    technologies: ["React", "Next.js", "HTML5", "CSS3", "JavaScript"],
    color: "#2878D0",
  },
  {
    number: "02",
    title: "Backend",
    description: "Application logic and server-side functionality.",
    icon: Server,
    technologies: ["Node.js", "Express.js"],
    color: "#7952B3",
  },
  {
    number: "03",
    title: "Database",
    description: "Managing and organizing application data.",
    icon: Database,
    technologies: ["MongoDB"],
    color: "#159B75",
  },
  {
    number: "04",
    title: "Design",
    description: "Planning the interface and user experience.",
    icon: Palette,
    technologies: ["Figma"],
    color: "#D946A8",
  },
];

function TechnologyStack() {
  return (
    <section
      id="technology-stack"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#F5F8FC] px-5 py-24 sm:px-8 lg:min-h-[760px] lg:px-16 lg:py-20"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-[#73B8F5]/20 blur-[140px]" />

      <motion.div
        animate={{
          x: [0, 35, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-32 top-10 h-[400px] w-[400px] rounded-full bg-[#B69AEF]/20 blur-[150px]"
      />

      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[350px] w-[450px] rounded-full bg-[#F0A4D5]/15 blur-[140px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Heading */}
        <div className="mb-14 text-center lg:mb-16">
          <Reveal direction="up">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#172438]/10 bg-white/70 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#2878D0]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#64748B]">
                06 / Technology Stack
              </span>
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.15}>
            <h2 className="text-3xl font-semibold tracking-tight text-[#172438] sm:text-4xl lg:text-5xl">
              Technology That Powers
              <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-[#1266A8] via-[#7952B3] to-[#D946A8] bg-clip-text text-transparent">
                The Experience.
              </span>
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#64748B] sm:text-base">
              The technology stack behind the platform brings together
              interface development, application functionality, data
              management, and experience design.
            </p>
          </Reveal>
        </div>

        {/* Technology cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {technologyGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <Reveal
                key={group.number}
                direction="up"
                delay={index * 0.15}
              >
                <motion.div
                  whileHover={{ y: -7 }}
                  transition={{ duration: 0.4, ease }}
                  className="group relative h-full overflow-hidden rounded-2xl border border-[#172438]/[0.08] bg-white/80 p-6 shadow-[0_12px_45px_rgba(23,36,56,0.045)] backdrop-blur-sm transition-all duration-500 hover:border-[#A7C9EB] hover:shadow-[0_20px_50px_rgba(23,36,56,0.09)] lg:min-h-[270px]"
                >
                  {/* Top accent */}
                  <div
                    className="absolute left-0 top-0 h-[3px] w-full opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(to right, transparent, ${group.color}, transparent)`,
                    }}
                  />

                  {/* Card header */}
                  <div className="mb-7 flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.18em] text-[#94A3B8]">
                      {group.number}
                    </span>

                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        color: group.color,
                        backgroundColor: `${group.color}12`,
                      }}
                    >
                      <Icon size={21} strokeWidth={1.8} />
                    </div>
                  </div>

                  <h3 className="mb-2 text-xl font-semibold text-[#172438]">
                    {group.title}
                  </h3>

                  <p className="mb-6 text-sm leading-6 text-[#718096]">
                    {group.description}
                  </p>

                  {/* Technology tags */}
                  <div className="flex flex-wrap gap-2">
                    {group.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-[#172438]/[0.07] bg-[#F5F8FC] px-3 py-2 text-xs font-medium text-[#43546B] transition-all duration-300 group-hover:border-[#A7C9EB]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom statement */}
        <Reveal direction="up" delay={0.35}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-4">
            <span className="text-sm text-[#718096]">
              Every technology serves a purpose.
            </span>

            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#172438]">
              One connected experience
              <ArrowUpRight size={16} className="text-[#7952B3]" />
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default TechnologyStack;
