
import { ArrowUpRight, Globe, Layers, Sparkles, BriefcaseBusiness } from "lucide-react";

function ProjectDetails() {
  const details = [
    {
      icon: <BriefcaseBusiness size={21} />,
      label: "Project",
      value: "Aksharaworld"
    },
    {
      icon: <Layers size={21} />,
      label: "Industry",
      value: "Astrology & Spiritual Services"
    },
    {
      icon: <Globe size={21} />,
      label: "Platform",
      value: "Custom Website"
    },
    {
      icon: <Sparkles size={21} />,
      label: "Key Focus",
      value: "AI-Powered Kundali & Consultations"
    }
  ];

  return (
    <section className="bg-[#F3F8FC] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          <div>
            <span className="text-sm font-bold tracking-[0.2em] text-[#1266A8] uppercase">
              Project Information
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-[#172438] leading-tight mt-5">
              The details behind
              <span className="text-[#1266A8]"> the project.</span>
            </h2>

            <p className="text-slate-600 leading-8 mt-6 max-w-lg">
              Aksharaworld brings astrology services into a
              custom digital platform, featuring free AI-powered
              Kundali generation and consultation services.
            </p>

            <a
              href="https://digitalutilization.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-8 text-[#1266A8] font-bold hover:gap-4 transition-all"
            >
              Visit Digital Utilization
              <ArrowUpRight size={19} />
            </a>
          </div>

          <div className="bg-white rounded-3xl p-7 md:p-10 shadow-sm border border-slate-100">

            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-[#172438]">
                Project Overview
              </h3>
              <span className="text-xs font-bold text-[#1266A8] bg-[#EAF3FA] px-3 py-2 rounded-full">
                CASE STUDY
              </span>
            </div>

            <div className="divide-y divide-slate-100">

              {details.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 py-6 first:pt-0 last:pb-0"
                >
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-[#EAF3FA] text-[#1266A8] flex items-center justify-center">
                    {item.icon}
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">
                      {item.label}
                    </p>

                    <p className="font-bold text-[#172438] mt-1">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default ProjectDetails;
