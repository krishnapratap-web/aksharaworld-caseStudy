
import {
  Sparkles,
  FileText,
  MessageCircle,
  ArrowUpRight
} from "lucide-react";

function Features() {
  const features = [
    {
      number: "01",
      icon: <Sparkles size={28} />,
      title: "AI-Powered Kundali",
      description:
        "An AI-powered Kundali generator designed to bring personalized astrology insights into a digital experience.",
      tag: "ARTIFICIAL INTELLIGENCE"
    },
    {
      number: "02",
      icon: <FileText size={28} />,
      title: "Free Kundali Generation",
      description:
        "Users can explore Kundali generation through a free online experience.",
      tag: "FREE ACCESS"
    },
    {
      number: "03",
      icon: <MessageCircle size={28} />,
      title: "Astrology Consultations",
      description:
        "A digital platform that brings astrology consultation services within reach of users.",
      tag: "CONSULTATION"
    }
  ];

  return (
    <section
      id="features"
      className="bg-[#F3F8FC] py-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 mb-14">

          <div className="max-w-2xl">
            <span className="text-sm font-bold tracking-[0.2em] text-[#1266A8] uppercase">
              What Makes It Special
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-[#172438] leading-tight mt-5">
              An astrology experience,
              <span className="text-[#1266A8]"> reimagined.</span>
            </h2>
          </div>

          <p className="text-slate-600 leading-8 max-w-md">
            Explore the key services that bring the Aksharaworld
            digital astrology platform together.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {features.map((feature) => (
            <div
              key={feature.number}
              className="group bg-white rounded-3xl p-8 border border-slate-100 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-300"
            >

              <div className="flex justify-between items-center">
                <div className="w-14 h-14 rounded-2xl bg-[#EAF3FA] flex items-center justify-center text-[#1266A8] group-hover:bg-[#1266A8] group-hover:text-white transition">
                  {feature.icon}
                </div>

                <span className="text-3xl font-bold text-slate-200">
                  {feature.number}
                </span>
              </div>

              <p className="text-xs font-bold tracking-widest text-[#1266A8] mt-10">
                {feature.tag}
              </p>

              <h3 className="text-2xl font-bold text-[#172438] mt-3">
                {feature.title}
              </h3>

              <p className="text-slate-600 leading-7 mt-4">
                {feature.description}
              </p>

              <div className="flex justify-end mt-8 text-[#1266A8] group-hover:translate-x-1 transition">
                <ArrowUpRight size={22} />
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;
