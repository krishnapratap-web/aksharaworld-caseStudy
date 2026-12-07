
import { ArrowUpRight, Sparkles } from "lucide-react";

function CTA() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="relative overflow-hidden bg-[#1266A8] rounded-[2rem] px-7 py-16 md:p-16 text-center">

          {/* Background decoration */}
          <div className="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-white/10 blur-2xl" />

          <div className="relative max-w-2xl mx-auto">

            <div className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 bg-white/15 px-4 py-2 rounded-full">
              <Sparkles size={16} />
              DIGITAL UTILIZATION
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mt-7">
              Let's create something
              <span className="block text-blue-200">
                meaningful digitally.
              </span>
            </h2>

            <p className="text-blue-100 leading-8 mt-6">
              Discover more digital projects and experiences
              by exploring Digital Utilization.
            </p>

            <a
              href="https://digitalutilization.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-white text-[#1266A8] px-7 py-4 rounded-full font-bold mt-9 hover:bg-blue-50 transition"
            >
              Explore BMDU
              <ArrowUpRight size={19} />
            </a>

          </div>
        </div>

      </div>
    </section>
  );
}

export default CTA;
