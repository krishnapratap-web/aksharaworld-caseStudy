
import {
  Sparkles,
  Gift,
  MessageCircle,
  CheckCircle2
} from "lucide-react";

function Solution() {
  const solutions = [
    {
      icon: <Sparkles size={22} />,
      title: "AI-Powered Kundali Generator",
      description:
        "An AI-powered feature that brings Kundali generation into the digital experience."
    },
    {
      icon: <Gift size={22} />,
      title: "Free Kundali Generation",
      description:
        "Users can access free Kundali generation through the website."
    },
    {
      icon: <MessageCircle size={22} />,
      title: "Astrology Consultations",
      description:
        "Consultation services are also available as part of the platform."
    }
  ];

  return (
    <section className="bg-white py-24">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>

            <span className="text-sm font-bold tracking-[0.2em] text-[#1266A8] uppercase">
              The Digital Solution
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-[#172438] leading-tight mt-5">
              One platform,
              <span className="text-[#1266A8]"> multiple astrology services.</span>
            </h2>

            <p className="text-slate-600 leading-8 mt-7">
              Aksharaworld brings together a custom website,
              free AI-powered Kundali generation and astrology
              consultation services in one digital destination.
            </p>

            <div className="mt-8 flex flex-col gap-4">

              <div className="flex items-center gap-3 text-slate-700 font-medium">
                <CheckCircle2 className="text-[#1266A8]" size={20} />
                Custom website experience
              </div>

              <div className="flex items-center gap-3 text-slate-700 font-medium">
                <CheckCircle2 className="text-[#1266A8]" size={20} />
                AI-powered Kundali generation
              </div>

              <div className="flex items-center gap-3 text-slate-700 font-medium">
                <CheckCircle2 className="text-[#1266A8]" size={20} />
                Astrology consultation services
              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="bg-[#F3F8FC] rounded-[2rem] p-6 md:p-9">

            <p className="text-sm font-bold tracking-widest text-[#1266A8] uppercase mb-7">
              Platform Capabilities
            </p>

            <div className="flex flex-col gap-5">

              {solutions.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 flex gap-5 items-start border border-slate-100 hover:shadow-lg hover:shadow-blue-900/5 transition"
                >

                  <div className="w-12 h-12 shrink-0 bg-[#EAF3FA] text-[#1266A8] rounded-xl flex items-center justify-center">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="font-bold text-[#172438] text-lg">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-500 leading-7 mt-2">
                      {item.description}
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

export default Solution;
