"use client";

import { Quote, ArrowUpRight } from "lucide-react";

const TrustBar = () => {
  const caseStudies = [
    {
      clientType: "Hospitality Client",
      metric: "+340% Leads",
      timeline: "in 90 days",
      channels: "Meta Ads + Local SEO",
      quote:
        "“Horizon Leap completely transformed our lead flow. Best decision we made this year.”",
      author: "Michael T., Restaurant Owner",
      color: "#8F41C9", // Purple
    },
    {
      clientType: "Real Estate Client",
      metric: "4.2x ROAS",
      timeline: "with Consistent Flow",
      channels: "Google Ads + Optimized Funnels + Content Management",
      quote:
        "“Transparent, results-obsessed, and actually fun to work with. The ROI speaks for itself.”",
      author: "Sarah K., Real estate agent",
      color: "#D86646", // Peach/Red
    },
    {
      clientType: "E-commerce Client",
      metric: "+185% Revenue",
      timeline: "Scaled Globally",
      channels: "Social Commerce & Creative Testing",
      quote:
        "“They understand global scaling while keeping execution efficient. Highly recommended.”",
      author: "Ahmed R., Middle East-based brand",
      color: "#F2D05A", // Yellow
    },
  ];

  return (
    <section
      id="results"
      className="py-24 px-6 md:px-12 bg-[#000000] text-white relative overflow-hidden"
    >
      {/* Subtle background gradient wash */}
      <div className="absolute top-[40%] left-[-10%] w-[600px] h-[600px] bg-[#D86646]/5 blur-[150px] rounded-full -z-10"></div>

      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-white/40 font-bold uppercase tracking-[0.3em] text-sm mb-4">
            04. Proof
          </h2>
          <h3 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Real Results.{" "}
            <span className="bg-gradient-to-r from-[#8F41C9] via-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
              Real Growth.
            </span>
          </h3>
        </div>

        {/* Case Studies Grid Layout */}
        <div className="space-y-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="group bg-[#0a0a0a] border border-white/5 rounded-3xl p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 hover:border-white/10 transition-all duration-300 relative overflow-hidden"
            >
              {/* Glow Accent Stripe on Hover */}
              <div
                className="absolute left-0 top-0 h-full w-1 opacity-40 group-hover:w-1.5 transition-all"
                style={{ backgroundColor: study.color }}
              ></div>

              {/* Left Segment: Huge Metrics Data Display */}
              <div className="space-y-2 min-w-[280px]">
                <span
                  className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/10"
                  style={{ color: study.color }}
                >
                  {study.clientType}
                </span>
                <div className="pt-3">
                  <p className="text-4xl md:text-5xl font-black tracking-tight text-white flex items-center gap-2">
                    {study.metric}
                    <ArrowUpRight
                      size={24}
                      style={{ color: study.color }}
                      className="opacity-60 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </p>
                  <p className="text-white/40 text-sm font-medium mt-1 uppercase tracking-wide">
                    {study.timeline}
                  </p>
                </div>
                <p className="text-xs text-white/60 font-semibold tracking-tight max-w-[240px] pt-2">
                  {study.channels}
                </p>
              </div>

              {/* Divider Line for Desktop */}
              <div className="hidden lg:block h-20 w-px bg-white/10"></div>

              {/* Right Segment: Client Quote Card */}
              <div className="flex-grow max-w-3xl space-y-4 relative">
                <Quote className="absolute -top-4 -left-4 text-white/5 w-12 h-12 pointer-events-none" />
                <p className="text-lg md:text-xl font-light leading-relaxed text-white/90 italic relative z-10">
                  {study.quote}
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-px bg-white/20"></div>
                  <p className="text-sm font-bold opacity-60 tracking-wide text-white">
                    {study.author}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;

// // src/sections/TrustBar.js
// "use client";

// const TrustBar = () => {
//   const projections = [
//     {
//       industry: "Hospitality",
//       current: "2.5%",
//       target: "4.0% +",
//       channel: "Local SEO & TikTok",
//       color: "#8F41C9",
//     },
//     {
//       industry: "Real Estate",
//       current: "1.0%",
//       target: "2.5% +",
//       channel: "Google Ads & Meta",
//       color: "#D86646",
//     },
//     {
//       industry: "E-Commerce",
//       current: "3.0%",
//       target: "5.0% +",
//       channel: "Social Commerce",
//       color: "#F2D05A",
//     },
//     {
//       industry: "Professional Services",
//       current: "1.5%",
//       target: "3.0% +",
//       channel: "GEO & Google Ads",
//       color: "#D86646",
//     },
//   ];

//   return (
//     <section className="py-24 px-6 md:px-12 bg-[#000000] text-white">
//       <div className="max-w-[1440px] mx-auto">
//         <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
//           <div className="max-w-2xl">
//             <h2 className="text-white/40 font-bold uppercase tracking-[0.3em] text-sm mb-4">
//               04. The Trust Bar
//             </h2>
//             <h3 className="text-4xl md:text-6xl font-extrabold tracking-tight">
//               Results You Can{" "}
//               <span className="bg-gradient-to-r from-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
//                 Take to the Bank.
//               </span>
//             </h3>
//           </div>
//           <p className="text-white/50 text-lg max-w-sm italic border-l border-[#8F41C9] pl-6">
//             "We believe in 100% transparency and KPI-driven service agreements."
//           </p>
//         </div>

//         {/* PERFORMANCE TABLE */}
//         <div className="overflow-x-auto rounded-3xl border border-white/10 bg-[#0a0a0a] relative">
//           {/* Subtle Background Glow */}
//           <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#8F41C9] opacity-5 blur-[120px] -z-10"></div>

//           <table className="w-full text-left border-collapse">
//             <thead>
//               <tr className="border-b border-white/10">
//                 <th className="p-8 text-white/40 uppercase tracking-widest text-xs font-bold">
//                   Industry
//                 </th>
//                 <th className="p-8 text-white/40 uppercase tracking-widest text-xs font-bold">
//                   Avg. Conversion
//                 </th>
//                 <th className="p-8 text-white/40 uppercase tracking-widest text-xs font-bold text-[#F2D05A]">
//                   Horizon Leap Target
//                 </th>
//                 <th className="p-8 text-white/40 uppercase tracking-widest text-xs font-bold">
//                   Primary Channel
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-white/5">
//               {projections.map((row, index) => (
//                 <tr
//                   key={index}
//                   className="group hover:bg-white/5 transition-colors"
//                 >
//                   <td className="p-8 font-bold text-xl">{row.industry}</td>
//                   <td className="p-8 text-white/60 text-lg">{row.current}</td>
//                   <td className="p-8">
//                     <span className="text-2xl font-black text-white px-4 py-1 rounded-lg bg-white/5 border border-white/10 group-hover:border-[#F2D05A]/50 transition-colors">
//                       {row.target}
//                     </span>
//                   </td>
//                   <td className="p-8">
//                     <div className="flex items-center gap-3">
//                       <div
//                         className="w-2 h-2 rounded-full"
//                         style={{ backgroundColor: row.color }}
//                       ></div>
//                       <span className="text-white/80 font-medium">
//                         {row.channel}
//                       </span>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* LOCAL PROOF BANNER */}
//         <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center p-10 bg-[#0a0a0a] rounded-3xl border border-white/5">
//           <p className="text-xl text-white/70 leading-relaxed">
//             Unlike "faceless" national agencies, we are{" "}
//             <span className="text-white font-bold">
//               proudly Gold Coast-based
//             </span>
//             , working from our office in the heart of the region. [cite: 49]
//           </p>
//           <div className="flex flex-wrap gap-4 justify-start md:justify-end">
//             {[
//               "Southport",
//               "Surfers Paradise",
//               "Burleigh Heads",
//               "Coolangatta",
//             ].map((loc) => (
//               <span
//                 key={loc}
//                 className="text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full bg-[#111] border border-white/10 text-white/40"
//               >
//                 {loc}
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TrustBar;
