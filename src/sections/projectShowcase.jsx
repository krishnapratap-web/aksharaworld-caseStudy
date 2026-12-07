import akshraMobile from "../assets/akshara-mobile1.jpeg";
import akshra from "../assets/akshra.png";
import { ExternalLink, Monitor, Smartphone } from "lucide-react";

function projectShowcase() {
  return (
    <section className="bg-white py-24" id="showcase">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-bold tracking-[0.2em] text-[#1266A8] uppercase">
            Project Showcase
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold text-[#172438] mt-5">
            A closer look at
            <span className="text-[#1266A8]"> Aksharaworld.</span>
          </h2>

          <p className="text-slate-600 mt-5 leading-8">
            Explore the digital experience created for Aksharaworld,
            bringing AI-powered Kundali generation and astrology
            consultations together.
          </p>
        </div>

        <div className="bg-[#F3F8FC] rounded-[2rem] p-4 md:p-8 lg:p-12">

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">

            {/* Browser header */}
            <div className="h-12 border-b border-slate-200 flex items-center px-5 gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
              <span className="w-3 h-3 rounded-full bg-green-400"></span>

              <div className="hidden sm:block mx-auto bg-slate-100 rounded-md px-12 py-1 text-xs text-slate-400">
                Aksharaworld Website
              </div>
            </div>

           
<div className="grid lg:grid-cols-[1fr_280px] gap-8 items-center">

  {/* Desktop Preview */}
  <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
    

    <img
      src={akshra}
      alt="Aksharaworld desktop website"
      className="w-full h-auto object-top"
    />
  </div>

  {/* Mobile Preview */}
  <div className="flex justify-center">
    <div className="w-[220px] bg-[#172438] rounded-[2.5rem] p-2 shadow-2xl">
      <div className="bg-white rounded-[2rem] overflow-hidden">
        <div className="h-6 flex justify-center items-center">
          <div className="w-16 h-1.5 bg-slate-300 rounded-full"></div>
        </div>

        <img
          src={akshraMobile}
          alt="Aksharaworld mobile website"
          className="w-full h-auto object-top"
        />
      </div>
    </div>
  </div>

</div>


          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-7">

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center text-[#1266A8]">
                <Monitor size={22} />
              </div>

              <div>
                <h3 className="font-bold text-[#172438]">
                  Website Preview
                </h3>
                <p className="text-sm text-slate-500">
                  Aksharaworld Digital Platform
                </p>
              </div>
            </div>

            <span className="text-sm text-slate-500 flex items-center gap-2">
              <Smartphone size={17} />
              Responsive digital experience
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}

export default projectShowcase;
