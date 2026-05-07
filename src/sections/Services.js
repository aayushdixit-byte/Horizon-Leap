// src/sections/Services.js
"use client";

const Services = () => {
  const pillars = [
    {
      id: "01",
      title: "Social Media Dominance",
      subtitle: "Capture Attention Where Your Audience is Scrolling",
      color: "#8F41C9", // Purple
      tags: ["TikTok Ads", "Instagram & FB", "Social Commerce"],
      desc: "In 2026, platforms are full-funnel marketplaces. We specialize in high-velocity creative testing and 'native-feel' UGC.",
    },
    {
      id: "02",
      title: "Google Ecosystem",
      subtitle: "Be the Answer to Every Local Search",
      color: "#D86646", // Peach/Red
      tags: ["PPC Management", "Local SEO", "Google Page Mgmt"],
      desc: "Dominate 'Near Me' searches. We combine AI-assisted bidding with the authority of an optimized Google Business Profile.",
    },
    {
      id: "03",
      title: "Web Dev & 2026 SEO",
      subtitle: "A Website That Works Overtime",
      color: "#F2D05A", // Yellow
      tags: ["Conversion Design", "Generative SEO (GEO)", "Tech Health"],
      desc: "With AI-powered discovery, we focus on 'Answer Engine Optimization' to ensure your brand is cited by AI platforms.",
    },
  ];

  return (
    <section
      id="services"
      className="py-24 px-6 md:px-12 bg-[#000000] text-white"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-16">
          <h2 className="text-white/40 font-bold uppercase tracking-[0.3em] text-sm mb-4">
            02. Our Expertise
          </h2>
          <h3 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            The Service <span className="text-[#8F41C9]">Pillars.</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div
              key={p.id}
              className="group relative bg-[#0a0a0a] border border-white/10 p-8 rounded-3xl hover:border-white/20 transition-all"
            >
              {/* Pillar ID accent */}
              <span
                className="text-5xl font-black opacity-5 absolute top-6 right-8 group-hover:opacity-10 transition-opacity"
                style={{ color: p.color }}
              >
                {p.id}
              </span>

              <h4
                className="text-sm font-bold uppercase tracking-widest mb-2"
                style={{ color: p.color }}
              >
                {p.title}
              </h4>
              <h5 className="text-2xl font-bold mb-4 leading-tight">
                {p.subtitle}
              </h5>
              <p className="text-white/50 mb-8 leading-relaxed">{p.desc}</p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-bold uppercase tracking-tighter px-3 py-1 rounded-full border border-white/10 bg-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Bottom Decorative Bar */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 group-hover:w-1/2 transition-all duration-500 rounded-t-full"
                style={{ backgroundColor: p.color }}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
