
import { motion } from "framer-motion";

import desktopImage from "../assets/akshra.png";
import mobileImage from "../assets/akshara-mobile1.jpeg";
import mobileImage2 from "../assets/akshra-mobile.jpeg";


const smoothReveal = {
  duration: 1.5,
  ease: [0.16, 1, 0.3, 1],
};

function ProjectShowcase() {
  return (
    <section
      id="project-showcase"
      className="relative overflow-hidden bg-[#F3F8FC] pb-8 pt-8 sm:pb-11 lg:pb-15"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ x: [0, 18, 0], y: [0, 12, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#DCEEFF] opacity-70 blur-[120px]"
        />

        <motion.div
          animate={{ x: [0, -15, 0], y: [0, -12, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#E4F2FA] opacity-70 blur-[120px]"
        />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={smoothReveal}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[#0055FF]" />

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0055FF]">
              02 / The Digital Experience
            </p>

            <span className="h-[2px] w-8 bg-[#0055FF]" />
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#172438] sm:text-4xl lg:text-5xl">
            One Experience.
            <span className="block text-[#0055FF]">Every Screen.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Explore how Aksharaworld's digital experience adapts seamlessly
            across desktop and mobile devices.
          </p>
        </motion.div>

        {/* Device Showcase */}
        <div className="relative mx-auto max-w-6xl pb-16 lg:pb-20">

          {/* Desktop Browser Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 45 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ ...smoothReveal, duration: 1.7 }}
            whileHover={{ y: -5 }}
            className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-[0_30px_80px_-25px_rgba(23,36,56,0.25)] sm:rounded-2xl sm:p-3"
          >
            {/* Browser Header */}
            <div className="flex items-center gap-2 border-b border-slate-100 px-2 pb-3 sm:px-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-300" />

              <div className="ml-3 flex-1 rounded-md bg-slate-50 px-3 py-1.5 text-center">
                <span className="text-[9px] text-slate-400 sm:text-xs">
                  aksharaworld.com
                </span>
              </div>
            </div>

            {/* Desktop Screenshot */}
            <div className="mt-2 overflow-hidden rounded-lg bg-white">
              <img
                src={desktopImage}
                alt="Aksharaworld desktop website"
                className="block h-auto w-full object-contain object-top"
              />
            </div>
          </motion.div>

          {/* First Mobile Phone */}
          <motion.div
            initial={{ opacity: 0, x: 65, y: 30 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ ...smoothReveal, delay: 0.35 }}
            whileHover={{ y: -7 }}
            className="absolute -bottom-2 right-3 z-10 w-[125px] rounded-[22px] border-[1px] border-[#172438] bg-[#172438] p-1.5 shadow-2xl sm:right-8 sm:w-[175px] sm:rounded-[30px] sm:border-[2px] sm:p-2 md:right-12 md:w-[200px] lg:-bottom-4 lg:right-16 lg:w-[225px]"
          >
            <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-slate-500 sm:mb-2 sm:w-12" />

            <div className="overflow-hidden rounded-[13px] bg-white sm:rounded-[18px]">
              <img
                src={mobileImage}
                alt="Aksharaworld mobile website"
                className="block h-auto w-full object-contain object-top"
              />
            </div>

            <div className="mx-auto mt-1.5 h-1 w-8 rounded-full bg-slate-500 sm:mt-2 sm:w-12" />
          </motion.div>

          {/* Second Mobile Phone */}
          <motion.div
            initial={{ opacity: 0, x: 65, y: 30 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ ...smoothReveal, delay: 0.65 }}
            whileHover={{ y: -7 }}
            className="absolute -bottom-2 right-[150px] z-10 w-[100px] rounded-[22px] border-[3px] border-[#172438] bg-[#172438] p-1.5 shadow-2xl sm:right-[205px] sm:w-[140px] md:right-[250px] md:w-[160px] lg:-bottom-4 lg:right-[300px] lg:w-[180px]"
          >
            <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-slate-500 sm:mb-2 sm:w-12" />

            <div className="overflow-hidden rounded-[13px] bg-white sm:rounded-[18px]">
              <img
                src={mobileImage2}
                alt="Aksharaworld second mobile screen"
                className="block h-auto w-full object-contain object-top"
              />
            </div>

            <div className="mx-auto mt-1.5 h-1 w-8 rounded-full bg-slate-500 sm:mt-2 sm:w-12" />
          </motion.div>
        </div>

        {/* Bottom Caption */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ ...smoothReveal, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-slate-500"
        >
          <span>Aksharaworld</span>
          <span className="h-1 w-1 rounded-full bg-[#0055FF]" />
          <span>Desktop & Mobile Experience</span>
        </motion.div>
      </div>
    </section>
  );
}

export default ProjectShowcase;
