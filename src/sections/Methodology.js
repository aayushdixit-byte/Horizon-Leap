// src/sections/Methodology.js
"use client";

const Methodology = () => {
  const steps = [
    {
      phase: "Phase 01",
      title: "Deep Discovery & Audit",
      desc: "We don't guess; we audit. We analyze your market gap, competitors' spend, and digital health to build a custom roadmap.",
      color: "#8F41C9", // Purple
    },
    {
      phase: "Phase 02",
      title: "Technical & Creative Foundation",
      desc: "We build assets—websites that load in under 1.5 seconds and social ads with hooks that stop the scroll.",
      color: "#D86646", // Peach
    },
    {
      phase: "Phase 03",
      title: "Omnichannel Execution",
      desc: "We launch an integrated campaign where Social builds the bridge, SEO provides the foundation, and Paid Ads drive volume.",
      color: "#F2D05A", // Yellow
    },
    {
      phase: "Phase 04",
      title: "Continuous Optimization",
      desc: "Marketing is not 'set and forget.' We track CPA and ROAS in real-time, refining every dollar for maximum impact.",
      color: "#D86646", // Red/Peach
    },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-[#000000] text-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-20 text-center md:text-left">
          <h2 className="text-white/40 font-bold uppercase tracking-[0.3em] text-sm mb-4">
            03. Our Process
          </h2>
          <h3 className="text-4xl md:text-7xl font-extrabold tracking-tight">
            The{" "}
            <span className="bg-gradient-to-r from-[#8F41C9] to-[#F2D05A] bg-clip-text text-transparent">
              Methodology.
            </span>
          </h3>
        </div>

        {/* The Steps Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Decorative Connecting Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-[1px] bg-gradient-to-r from-[#8F41C9] via-[#D86646] to-[#F2D05A] opacity-20"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Circle Marker */}
              <div
                className="w-12 h-12 rounded-full mb-8 flex items-center justify-center font-bold text-black z-10 relative transition-transform group-hover:scale-110"
                style={{ backgroundColor: step.color }}
              >
                {index + 1}
              </div>

              <div className="space-y-4">
                <span
                  className="text-[12px] font-bold uppercase tracking-widest opacity-50"
                  style={{ color: step.color }}
                >
                  {step.phase}
                </span>
                <h4 className="text-2xl font-bold leading-tight group-hover:text-white transition-colors">
                  {step.title}
                </h4>
                <p className="text-white/50 leading-relaxed text-sm md:text-base">
                  {step.desc}
                </p>
              </div>

              {/* Mobile/Tablet Connector */}
              <div className="lg:hidden absolute left-6 top-12 w-[1px] h-full bg-white/10 -z-10"></div>
            </div>
          ))}
        </div>

        {/* Bottom Callout */}
        <div className="mt-20 p-1 bg-gradient-to-r from-[#8F41C9] via-[#D86646] to-[#F2D05A] rounded-3xl">
          <div className="bg-black rounded-[22px] p-8 md:p-12 text-center">
            <p className="text-2xl md:text-3xl font-light">
              Ready to see the{" "}
              <span className="font-bold">view from the top?</span>
            </p>
            <button className="mt-8 bg-white text-black font-bold px-10 py-4 rounded-full hover:bg-opacity-90 transition-all">
              Start Phase 01 Audit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
