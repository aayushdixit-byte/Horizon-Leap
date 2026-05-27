"use client";

import { Check } from "lucide-react";

const Services = () => {
  const packages = [
    {
      title: "Minimum Package",
      price: "$499",
      period: "month AUD",
      desc: "Perfect for businesses ready to build momentum.",
      color: "#8F41C9", // Purple
      popular: false,
      features: [
        "Social Media Management + Content",
        "Meta & Google Ads (managed)",
        "Google Business Profile Optimization",
        "Monthly Performance Reports",
        "2 Strategy Calls per month",
      ],
    },
    {
      title: "Growth Package",
      price: "$1999",
      period: "month AUD",
      desc: "For businesses serious about scaling.",
      color: "#D86646", // Peach/Red
      popular: true,
      features: [
        "Full-funnel Meta + Google Ads",
        "SEO + Content Strategy",
        "Landing Page Optimization & Conversion Design",
        "AI-Powered Creative Testing",
        "Weekly Optimization & Reporting",
        "Dedicated Account Manager",
      ],
    },
    {
      title: "Scale / Enterprise Package",
      price: "$4999",
      period: "month AUD",
      desc: "For ambitious brands dominating markets.",
      color: "#F2D05A", // Yellow
      popular: false,
      features: [
        "Omnichannel Strategy (SEO, Paid, Social, Email)",
        "Advanced AI & Generative SEO (GEO)",
        "Custom Funnels & Web Development",
        "Competitor Intelligence & Advanced Analytics",
        "Priority Support & Quarterly Deep Dives",
        "On demand strategy meetings",
      ],
    },
  ];

  return (
    <section
      id="services"
      className="py-24 px-6 md:px-12 bg-[#000000] text-white relative"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header Area */}
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-white/40 font-bold uppercase tracking-[0.3em] text-sm mb-4">
            02. Investment
          </h2>
          <h3 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Our Growth{" "}
            <span className="bg-gradient-to-r from-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
              Packages.
            </span>
          </h3>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`relative bg-[#0a0a0a] border p-8 rounded-3xl flex flex-col transition-all duration-300 ${
                pkg.popular
                  ? "border-[#D86646] lg:scale-105 shadow-[0_0_30px_rgba(216,102,70,0.15)] z-10"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              {/* Most Popular Label */}
              {pkg.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D86646] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                  Most Popular
                </span>
              )}

              {/* Package Header */}
              <div className="mb-6">
                <h4
                  className="text-sm font-bold uppercase tracking-widest mb-2"
                  style={{ color: pkg.color }}
                >
                  {pkg.title}
                </h4>
                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-4xl md:text-5xl font-black tracking-tight text-white">
                    {pkg.price}
                  </span>
                  <span className="text-white/50 text-sm font-medium">
                    / {pkg.period}
                  </span>
                </div>
                <p className="text-white/60 text-sm leading-relaxed min-h-[40px]">
                  {pkg.desc}
                </p>
              </div>

              <div className="w-full h-px bg-white/10 my-2"></div>

              {/* Features List */}
              <ul className="space-y-4 my-6 flex-grow">
                {pkg.features.map((feature, fIdx) => (
                  <li
                    key={fIdx}
                    className="flex items-start gap-3 text-sm text-white/80"
                  >
                    <span
                      className="mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center bg-white/5 text-white"
                      style={{ color: pkg.color }}
                    >
                      <Check size={14} />
                    </span>
                    <span className="leading-tight">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Action Button inside Card */}
              <button
                className="w-full mt-6 py-4 rounded-xl font-bold text-sm tracking-wide transition-all"
                style={{
                  backgroundColor: pkg.popular
                    ? "#D86646"
                    : "rgba(255,255,255,0.05)",
                  color: "#ffffff",
                  border: pkg.popular
                    ? "none"
                    : "1px solid rgba(255,255,255,0.1)",
                }}
              >
                Choose {pkg.title.split(" ")[0]}
              </button>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center bg-[#0a0a0a]/40 border border-white/5 p-6 rounded-2xl max-w-4xl mx-auto">
          <p className="text-sm text-white/50 leading-relaxed">
            <span className="text-[#F2D05A] font-bold">Note:</span> All packages
            include transparent reporting, cancel-anytime flexibility, and a
            results-driven approach. Custom solutions available.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;

// // src/sections/Services.js
// "use client";

// const Services = () => {
//   const pillars = [
//     {
//       id: "01",
//       title: "Social Media Dominance",
//       subtitle: "Capture Attention Where Your Audience is Scrolling",
//       color: "#8F41C9", // Purple
//       tags: ["TikTok Ads", "Instagram & FB", "Social Commerce"],
//       desc: "In 2026, platforms are full-funnel marketplaces. We specialize in high-velocity creative testing and 'native-feel' UGC.",
//     },
//     {
//       id: "02",
//       title: "Google Ecosystem",
//       subtitle: "Be the Answer to Every Local Search",
//       color: "#D86646", // Peach/Red
//       tags: ["PPC Management", "Local SEO", "Google Page Mgmt"],
//       desc: "Dominate 'Near Me' searches. We combine AI-assisted bidding with the authority of an optimized Google Business Profile.",
//     },
//     {
//       id: "03",
//       title: "Web Dev & 2026 SEO",
//       subtitle: "A Website That Works Overtime",
//       color: "#F2D05A", // Yellow
//       tags: ["Conversion Design", "Generative SEO (GEO)", "Tech Health"],
//       desc: "With AI-powered discovery, we focus on 'Answer Engine Optimization' to ensure your brand is cited by AI platforms.",
//     },
//   ];

//   return (
//     <section
//       id="services"
//       className="py-24 px-6 md:px-12 bg-[#000000] text-white"
//     >
//       <div className="max-w-[1440px] mx-auto">
//         <div className="mb-16">
//           <h2 className="text-white/40 font-bold uppercase tracking-[0.3em] text-sm mb-4">
//             02. Our Expertise
//           </h2>
//           <h3 className="text-4xl md:text-6xl font-extrabold tracking-tight">
//             The Service <span className="text-[#8F41C9]">Pillars.</span>
//           </h3>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {pillars.map((p) => (
//             <div
//               key={p.id}
//               className="group relative bg-[#0a0a0a] border border-white/10 p-8 rounded-3xl hover:border-white/20 transition-all"
//             >
//               {/* Pillar ID accent */}
//               <span
//                 className="text-5xl font-black opacity-5 absolute top-6 right-8 group-hover:opacity-10 transition-opacity"
//                 style={{ color: p.color }}
//               >
//                 {p.id}
//               </span>

//               <h4
//                 className="text-sm font-bold uppercase tracking-widest mb-2"
//                 style={{ color: p.color }}
//               >
//                 {p.title}
//               </h4>
//               <h5 className="text-2xl font-bold mb-4 leading-tight">
//                 {p.subtitle}
//               </h5>
//               <p className="text-white/50 mb-8 leading-relaxed">{p.desc}</p>

//               <div className="flex flex-wrap gap-2 mt-auto">
//                 {p.tags.map((tag) => (
//                   <span
//                     key={tag}
//                     className="text-[10px] font-bold uppercase tracking-tighter px-3 py-1 rounded-full border border-white/10 bg-white/5"
//                   >
//                     {tag}
//                   </span>
//                 ))}
//               </div>

//               {/* Bottom Decorative Bar */}
//               <div
//                 className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 group-hover:w-1/2 transition-all duration-500 rounded-t-full"
//                 style={{ backgroundColor: p.color }}
//               ></div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Services;
