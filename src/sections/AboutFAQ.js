"use client";

import { CheckCircle2, HelpCircle, Target, Sparkles } from "lucide-react";

const AboutFAQ = () => {
  return (
    <section
      id="process"
      className="py-24 px-6 md:px-12 bg-[#000000] text-white border-t border-white/5"
    >
      <div className="max-w-[1000px] mx-auto space-y-16">
        {/* 1. SECTION: Why Book The Session */}
        <div className="p-8 md:p-12 bg-[#0a0a0a] border border-white/5 rounded-3xl relative overflow-hidden group hover:border-[#8F41C9]/30 transition-all duration-300">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#8F41C9]/5 blur-3xl rounded-full"></div>

          <div className="w-12 h-12 rounded-2xl bg-[#8F41C9]/10 text-[#8F41C9] flex items-center justify-center mb-6">
            <HelpCircle size={24} />
          </div>

          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white group-hover:text-[#F2D05A] transition-colors">
            Why should you bother to book the strategy session?
          </h3>

          <div className="space-y-4 text-white/70 text-base md:text-lg leading-relaxed font-light">
            <p>
              If your business is stuck with inconsistent customer flow,
              unpredictable revenue, and slow growth — then this is the most
              valuable hour you’ll spend this month.
            </p>
            <p>
              During the free 30-minute strategy session, we’ll analyze your
              current marketing, identify exactly why you’re struggling to get
              consistent customers, and give you a clear, custom roadmap with
              actionable steps you can use immediately — even if you don’t work
              with us.
            </p>
            <p className="text-white font-medium bg-gradient-to-r from-[#8F41C9] to-[#D86646] bg-clip-text text-transparent inline-block pt-2">
              Most business owners leave the call with fresh clarity and at
              least 2-3 quick wins. Booking the call is the first step toward
              taking the leap.
            </p>
          </div>
        </div>

        {/* 2. SECTION: What We Contribute */}
        <div className="p-8 md:p-12 bg-[#0a0a0a] border border-white/5 rounded-3xl hover:border-[#D86646]/30 transition-all duration-300">
          <div className="w-12 h-12 rounded-2xl bg-[#D86646]/10 text-[#D86646] flex items-center justify-center mb-6">
            <Target size={24} />
          </div>

          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white">
            What will we contribute to you and your business?
          </h3>

          <p className="text-white/70 text-base md:text-lg mb-8 font-light">
            We fix your inconsistent customer acquisition problems and build
            predictable, reliable lead-generation systems that deliver new
            customers month after month. Specifically, you’ll get:
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {[
              "A clear customer acquisition strategy that actually works in today’s noisy market",
              "High-performing ad campaigns (Meta + Google) with strong ROI",
              "AI-enhanced creative & optimization backed by human strategy",
              "Transparent reporting and ongoing optimization",
              "More time to focus on running your business instead of chasing leads",
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm md:text-base text-white/80 leading-snug"
              >
                <CheckCircle2
                  size={18}
                  className="text-[#D86646] shrink-0 mt-0.5"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="pt-4 border-t border-white/5 text-base font-semibold text-[#F2D05A] italic">
            Our goal is simple: Help you move from feast-or-famine revenue to
            steady, sustainable growth.
          </p>
        </div>

        {/* 3. SECTION: Why Choose Us */}
        <div className="p-8 md:p-12 bg-[#0a0a0a] border border-white/5 rounded-3xl hover:border-[#F2D05A]/30 transition-all duration-300">
          <div className="w-12 h-12 rounded-2xl bg-[#F2D05A]/10 text-[#F2D05A] flex items-center justify-center mb-6">
            <Sparkles size={24} />
          </div>

          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white">
            Why should you choose us?
          </h3>

          <div className="space-y-4 text-white/70 text-base md:text-lg leading-relaxed font-light">
            <p>
              Because we’re not another generic agency. We’re built differently
              — founded by someone who has real world experience of growing his
              own business in a very competitive market.
            </p>
            <p>
              We combine smart AI tools for speed and scale with real human
              expertise, strategy, and accountability. You’ll work directly with
              experienced marketers who care about your results (not just your
              ad spend).
            </p>
            <p className="text-white font-medium">
              We focus on predictable customer flow and real business growth
              instead of vanity metrics. Plus, we offer flexible, transparent
              partnerships with no long-term lock-ins.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutFAQ;

// "use client";

// import { CheckCircle2, HelpCircle, Target, Sparkles } from "lucide-react";

// const AboutFAQ = () => {
//   return (
//     <section
//       id="process"
//       className="py-24 px-6 md:px-12 bg-[#000000] text-white border-t border-white/5"
//     >
//       <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
//         {/* LEFT COLUMN: Why Book & Strategy (5 Columns) */}
//         <div className="lg:col-span-5 space-y-8">
//           <div className="p-8 bg-[#0a0a0a] border border-white/5 rounded-3xl relative overflow-hidden group hover:border-[#8F41C9]/30 transition-all duration-300">
//             <div className="absolute top-0 right-0 w-32 h-32 bg-[#8F41C9]/5 blur-2xl rounded-full"></div>

//             <div className="w-12 h-12 rounded-2xl bg-[#8F41C9]/10 text-[#8F41C9] flex items-center justify-center mb-6">
//               <HelpCircle size={24} />
//             </div>

//             <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#F2D05A] transition-colors">
//               Why should you bother to book the strategy session?
//             </h3>

//             <div className="space-y-4 text-white/70 text-sm md:text-base leading-relaxed font-light">
//               <p>
//                 If your business is stuck with inconsistent customer flow,
//                 unpredictable revenue, and slow growth — then this is the most
//                 valuable hour you’ll spend this month.
//               </p>
//               <p>
//                 During the free 30-minute strategy session, we’ll analyze your
//                 current marketing, identify exactly why you’re struggling to get
//                 consistent customers, and give you a clear, custom roadmap with
//                 actionable steps you can use immediately — even if you don’t
//                 work with us.
//               </p>
//               <p className="text-white font-medium">
//                 Most business owners leave the call with fresh clarity and at
//                 least 2-3 quick wins. Booking the call is the first step toward
//                 taking the leap.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT COLUMN: Value & Edge (7 Columns) */}
//         <div className="lg:col-span-7 space-y-8">
//           {/* What We Contribute */}
//           <div className="p-8 bg-[#0a0a0a] border border-white/5 rounded-3xl hover:border-[#D86646]/30 transition-all duration-300">
//             <div className="w-12 h-12 rounded-2xl bg-[#D86646]/10 text-[#D86646] flex items-center justify-center mb-6">
//               <Target size={24} />
//             </div>

//             <h3 className="text-2xl font-bold mb-4 text-white">
//               What will we contribute to you and your business?
//             </h3>

//             <p className="text-white/70 text-base mb-6 font-light">
//               We fix your inconsistent customer acquisition problems and build
//               predictable, reliable lead-generation systems that deliver new
//               customers month after month. Specifically, you’ll get:
//             </p>

//             <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {[
//                 "A clear customer acquisition strategy that actually works in today’s noisy market",
//                 "High-performing ad campaigns (Meta + Google) with strong ROI",
//                 "AI-enhanced creative & optimization backed by human strategy",
//                 "Transparent reporting and ongoing optimization",
//                 "More time to focus on running your business instead of chasing leads",
//               ].map((item, idx) => (
//                 <li
//                   key={idx}
//                   className="flex items-start gap-3 text-sm text-white/80 leading-tight"
//                 >
//                   <CheckCircle2
//                     size={16}
//                     className="text-[#D86646] shrink-0 mt-0.5"
//                   />
//                   <span>{item}</span>
//                 </li>
//               ))}
//             </ul>

//             <p className="mt-6 text-sm font-semibold text-[#F2D05A] italic">
//               Our goal is simple: Help you move from feast-or-famine revenue to
//               steady, sustainable growth.
//             </p>
//           </div>

//           {/* Why Choose Us */}
//           <div className="p-8 bg-[#0a0a0a] border border-white/5 rounded-3xl hover:border-[#F2D05A]/30 transition-all duration-300">
//             <div className="w-12 h-12 rounded-2xl bg-[#F2D05A]/10 text-[#F2D05A] flex items-center justify-center mb-6">
//               <Sparkles size={24} />
//             </div>

//             <h3 className="text-2xl font-bold mb-4 text-white">
//               Why should you choose us?
//             </h3>

//             <div className="space-y-4 text-white/70 text-sm md:text-base leading-relaxed font-light">
//               <p>
//                 Because we’re not another generic agency. We’re built
//                 differently — founded by someone who has real world experience
//                 of growing his own business in a very competitive market.
//               </p>
//               <p>
//                 We combine smart AI tools for speed and scale with real human
//                 expertise, strategy, and accountability. You’ll work directly
//                 with experienced marketers who care about your results (not just
//                 your ad spend).
//               </p>
//               <p className="text-white font-medium">
//                 We focus on predictable customer flow and real business growth
//                 instead of vanity metrics. Plus, we offer flexible, transparent
//                 partnerships with no long-term lock-ins.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutFAQ;
