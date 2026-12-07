
import { ArrowUpRight, Globe, Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#111F32] text-white pt-16 pb-8">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid md:grid-cols-2 gap-12 pb-14">

          {/* Brand */}
          <div>
            <a
              href="https://digitalutilization.com/"
              target="_blank"
              rel="noreferrer"
              className="text-3xl font-extrabold tracking-tight"
            >
              BMDU<span className="text-[#57A6D8]">.</span>
            </a>

            <p className="text-slate-400 mt-4 max-w-sm leading-7">
              Let's Fly Digital. Building meaningful digital
              experiences through technology, creativity and innovation.
            </p>
          </div>

          {/* Links */}
          <div className="md:justify-self-end">
            <h3 className="text-lg font-bold mb-5">
              Explore
            </h3>

            <div className="flex flex-col gap-4 text-slate-400">
              <a href="#overview" className="hover:text-white transition">
                About Project
              </a>

              <a href="#features" className="hover:text-white transition">
                Features
              </a>

              <a href="#showcase" className="hover:text-white transition">
                Project Showcase
              </a>

              <a
                href="https://digitalutilization.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition inline-flex items-center gap-2"
              >
                Digital Utilization
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-700 pt-7 flex flex-col sm:flex-row justify-between gap-4 text-sm text-slate-400">

          <p>
            © {new Date().getFullYear()} BMDU. All rights reserved.
          </p>

          <p>
            Aksharaworld — Project Case Study
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
