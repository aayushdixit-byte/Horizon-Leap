"use client";

import Link from "next/link";
import MarqueeCross from "@/components/MarqueeCross";
import { Star, ShieldCheck, BarChart3 } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-[#000000] flex flex-col justify-center pt-32 pb-16 px-6 md:px-12 overflow-hidden text-white">
      {/* Ambient Glow - Adjusted for centered focus */}
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#8F41C9] opacity-[0.15] blur-[160px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[15%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#F2D05A] opacity-[0.08] blur-[140px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto w-full z-10 flex-grow flex flex-col justify-center items-center text-center">
        {/* CENTERED TEXT CONTENT CONTAINER */}
        <div className="flex flex-col space-y-6 max-w-[950px] items-center">
          {/* Take The Leap Flag */}
          <span className="inline-block text-[#F2D05A] font-bold uppercase tracking-[0.25em] text-xs md:text-sm">
            Take The Leap!
          </span>

          {/* Core Headline */}
          <h1 className="text-[42px] md:text-[68px] lg:text-[84px] font-extrabold leading-[1.05] tracking-tighter max-w-[900px]">
            Tired of Inconsistent Customer Flow and a Business That’s{" "}
            <span className="bg-gradient-to-r from-[#8F41C9] via-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
              Not Growing?
            </span>
          </h1>

          {/* Subheadline & Value Statement */}
          <div className="space-y-4 max-w-[800px]">
            <h2 className="text-base md:text-xl font-bold text-[#D86646] tracking-wide uppercase px-4">
              "We solve your inconsistent lead problem and create reliable
              customer acquisition that grows your business month after month."
            </h2>
            <p className="text-base md:text-xl font-light text-white/70 leading-relaxed max-w-[750px] mx-auto">
              We help ambitious businesses scale leads, revenue, and ROI with
              data-driven strategies, smart advertising, and transparent
              execution.
            </p>
          </div>

          {/* Prominent Center-Aligned High-Value Call to Action */}
          <div className="pt-6 w-full sm:w-auto">
            <Link
              href="#contact"
              className="inline-block bg-gradient-to-r from-[#8F41C9] to-[#D86646] text-white font-extrabold px-8 md:px-14 py-5 rounded-full text-base md:text-xl hover:scale-105 transition-transform text-center shadow-[0_0_35px_rgba(216,102,70,0.25)] w-full sm:w-auto"
            >
              Book Your Free 30-Min Strategy Call Worth $497 For Free
              <span className="block text-xs md:text-sm font-semibold text-[#F2D05A] mt-1 tracking-wider uppercase opacity-95">
                Get Your Free Marketing Audit
              </span>
            </Link>
          </div>
        </div>

        {/* VISUAL TRUST BAR - Centered grid framework */}
        <div className="mt-20 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-[1100px]">
          {/* Rating Pillar */}
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4 bg-[#0a0a0a]/60 backdrop-blur-sm p-5 rounded-2xl border border-white/5">
            <div className="p-3 bg-[#F2D05A]/10 rounded-xl text-[#F2D05A] shrink-0">
              <Star className="fill-[#F2D05A]" size={24} />
            </div>
            <div className="sm:text-left text-center">
              <p className="text-lg font-black tracking-tight">4.9/5 Average</p>
              <p className="text-xs text-white/40 uppercase tracking-wider font-bold">
                Client Rating
              </p>
            </div>
          </div>

          {/* Reporting Pillar */}
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4 bg-[#0a0a0a]/60 backdrop-blur-sm p-5 rounded-2xl border border-white/5">
            <div className="p-3 bg-[#8F41C9]/10 rounded-xl text-[#8F41C9] shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div className="sm:text-left text-center">
              <p className="text-lg font-black tracking-tight">Transparent</p>
              <p className="text-xs text-white/40 uppercase tracking-wider font-bold">
                Monthly Reporting
              </p>
            </div>
          </div>

          {/* ROI Pillar */}
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4 bg-[#0a0a0a]/60 backdrop-blur-sm p-5 rounded-2xl border border-white/5">
            <div className="p-3 bg-[#D86646]/10 rounded-xl text-[#D86646] shrink-0">
              <BarChart3 size={24} />
            </div>
            <div className="sm:text-left text-center">
              <p className="text-lg font-black tracking-tight">100% Focused</p>
              <p className="text-xs text-white/40 uppercase tracking-wider font-bold">
                On Your Pure ROI
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

// "use client";

// import Link from "next/link";
// import { Canvas } from "@react-three/fiber";
// import { Suspense } from "react";
// import LogoModel from "@/components/LogoModel";
// import LogoModelFBX from "@/components/LogoModelFBX";
// import MarqueeCross from "@/components/MarqueeCross";

// const Hero = () => {
//   return (
//     <section className="relative min-h-screen bg-[#000000] flex items-center pt-28 pb-20 px-6 md:px-12 overflow-hidden text-white">
//       {/* Ambient Glow */}
//       <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-[#8F41C9] opacity-20 blur-[150px] rounded-full"></div>
//       <div className="absolute bottom-[10%] right-[0%] w-[400px] h-[400px] bg-[#F2D05A] opacity-10 blur-[130px] rounded-full"></div>

//       <div className="max-w-[1440px] mx-auto w-full z-10">
//         <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
//           {/* LEFT SIDE (TEXT) */}
//           <div className="flex flex-col space-y-8 max-w-[700px]">
//             <span className="inline-block text-[#F2D05A] font-bold uppercase tracking-[0.25em] text-[13px]">
//               Australia’s first AI-integrated agency
//             </span>

//             <h1 className="text-[55px] md:text-[80px] lg:text-[100px] font-extrabold leading-[0.95] tracking-tighter">
//               The Gold Coast is{" "}
//               <span className="bg-gradient-to-r from-[#8F41C9] via-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
//                 Scaling.
//               </span>
//             </h1>

//             <p className="text-xl md:text-2xl font-light text-white/60 leading-relaxed">
//               We don't just "do" marketing. We build high-performance growth
//               engines for Gold Coast businesses.
//             </p>

//             <div className="pt-10 flex flex-col sm:flex-row gap-6">
//               <Link
//                 href="#contact"
//                 className="bg-gradient-to-r from-[#8F41C9] to-[#D86646] text-white font-bold px-12 py-5 rounded-full text-lg hover:scale-105 transition-transform text-center"
//               >
//                 Book Your Free $4,000 Strategy Session
//               </Link>

//               <Link
//                 href="#work"
//                 className="border border-white/20 hover:border-[#F2D05A] text-white font-bold px-12 py-5 rounded-full text-lg transition-colors text-center"
//               >
//                 View Our Case Studies
//               </Link>
//             </div>
//           </div>

//           {/* RIGHT SIDE (3D MODEL) */}
//           <div className="w-full lg:w-[50%] h-[400px] md:h-[500px]">
//             <MarqueeCross />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;
