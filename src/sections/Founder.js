"use client";

import Image from "next/image";
import {
  Globe,
  Instagram,
  Terminal,
  ShieldCheck,
  Zap,
  HeartHandshake,
} from "lucide-react";

const Founder = () => {
  return (
    <section
      id="about"
      className="py-24 px-6 md:px-12 bg-[#000000] text-white relative overflow-hidden"
    >
      {/* Dynamic Background Mesh Accent */}
      <div className="absolute top-1/2 right-[-10%] w-[450px] h-[450px] bg-[#8F41C9]/10 blur-[130px] rounded-full -z-10"></div>

      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-white/40 font-bold uppercase tracking-[0.3em] text-sm mb-4">
            03. The Core
          </h2>
          <h3 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Meet Dan –{" "}
            <span className="bg-gradient-to-r from-[#8F41C9] via-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
              Founder.
            </span>
          </h3>
        </div>

        {/* Component Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT SIDE: Copy & Story (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            <h4 className="text-2xl md:text-3xl font-light leading-snug">
              "Hi, I’m Dan — an Indian-Australian entrepreneur on a{" "}
              <span className="text-[#F2D05A] font-medium">
                365-day journey
              </span>{" "}
              to build a remote-first global digital marketing agency while
              traveling the world."
            </h4>

            <div className="space-y-4 text-white/70 text-base md:text-lg leading-relaxed font-light">
              <p>
                After years of operating a small business in Australia, I walked
                away from the traditional path to create something better — for
                myself and for the businesses I serve.
              </p>
              <p>
                Leveraging my experience in running a restaurant and being a
                business owner myself, at Horizon Leap, we combine real-world
                hustle with smart AI tools and global execution.
              </p>
              <p className="text-white font-medium text-xl bg-gradient-to-r from-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
                No fluff, no locked-in contracts, just measurable growth.
              </p>
            </div>

            {/* Social Channels Link Bar */}
            <div className="pt-6">
              <a
                href="https://instagram.com/thedan365x"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-white/5 border border-white/10 hover:border-[#D86646] p-4 rounded-2xl transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#D86646]/20 text-[#D86646] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Instagram size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 font-bold">
                    Follow the journey
                  </p>
                  <p className="text-sm font-bold text-white group-hover:text-[#F2D05A] transition-colors">
                    @thedan365x
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* RIGHT SIDE: Dynamic Typographic Manifest Card (5 Columns) */}
          <div className="lg:col-span-5 relative group w-full max-w-[450px] mx-auto lg:max-w-none aspect-[4/5]">
            {/* Soft decorative background gradient card framing */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-[#8F41C9] via-[#D86646] to-[#F2D05A] rounded-3xl opacity-20 group-hover:opacity-40 blur transition duration-700"></div>

            {/* Main Visual Text-Card Wrapper */}
            <div className="relative w-full h-full bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between p-8">
              {/* Top Meta Details Flag */}
              <div className="flex justify-between items-start z-10">
                <span className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase border border-white/15 text-white/60 flex items-center gap-1.5">
                  <Terminal size={12} className="text-[#8F41C9]" /> Mission
                  Statement
                </span>
                <span className="text-[#F2D05A] bg-[#F2D05A]/10 p-2 rounded-xl">
                  <Globe size={18} />
                </span>
              </div>

              {/* CENTER COMPONENT: Bold Typographic Value Pillars */}
              <div className="my-auto space-y-6 pt-4">
                <p className="text-xs uppercase tracking-[0.25em] text-white/30 font-bold">
                  Our Operating Framework
                </p>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-white/5 rounded-lg text-[#8F41C9] mt-0.5">
                      <Zap size={16} />
                    </div>
                    <div>
                      <h5 className="font-bold text-white text-sm">
                        Hustle & Intelligence
                      </h5>
                      <p className="text-xs text-white/50 leading-relaxed mt-0.5">
                        Combining real-world business grit with next-gen smart
                        tools.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-white/5 rounded-lg text-[#D86646] mt-0.5">
                      <ShieldCheck size={16} />
                    </div>
                    <div>
                      <h5 className="font-bold text-white text-sm">
                        Absolute Accountability
                      </h5>
                      <p className="text-xs text-white/50 leading-relaxed mt-0.5">
                        No locked-in traps or hidden retainers. Your results
                        carry our word.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-white/5 rounded-lg text-[#F2D05A] mt-0.5">
                      <HeartHandshake size={16} />
                    </div>
                    <div>
                      <h5 className="font-bold text-white text-sm">
                        Founder-Led Partnership
                      </h5>
                      <p className="text-xs text-white/50 leading-relaxed mt-0.5">
                        You work face-to-face with direct operators, never an
                        account intern.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Info Identity Card Layer */}
              <div className="bg-black/60 backdrop-blur-md border border-white/5 rounded-2xl p-4 z-10 mt-auto">
                <p className="font-bold text-base bg-gradient-to-r from-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
                  Horizon Leap Execution
                </p>
                <p className="text-xs text-white/40 font-medium tracking-wider uppercase mt-0.5">
                  Built For Ambitious Brands
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    // <section
    //   id="about"
    //   className="py-24 px-6 md:px-12 bg-[#000000] text-white relative overflow-hidden"
    // >
    //   {/* Dynamic Background Mesh Accent */}
    //   <div className="absolute top-1/2 right-[-10%] w-[450px] h-[450px] bg-[#8F41C9]/10 blur-[130px] rounded-full -z-10"></div>

    //   <div className="max-w-[1440px] mx-auto">
    //     {/* Section Header */}
    //     <div className="mb-16">
    //       <h2 className="text-white/40 font-bold uppercase tracking-[0.3em] text-sm mb-4">
    //         03. The Core
    //       </h2>
    //       <h3 className="text-4xl md:text-6xl font-extrabold tracking-tight">
    //         Meet Dan –{" "}
    //         <span className="bg-gradient-to-r from-[#8F41C9] via-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
    //           Founder.
    //         </span>
    //       </h3>
    //     </div>

    //     {/* Component Grid */}
    //     <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
    //       {/* LEFT SIDE: Copy & Story (7 Columns) */}
    //       <div className="lg:col-span-7 space-y-6">
    //         <h4 className="text-2xl md:text-3xl font-light leading-snug">
    //           "Hi, I’m Dan — an Indian-Australian entrepreneur on a{" "}
    //           <span className="text-[#F2D05A] font-medium">
    //             365-day journey
    //           </span>{" "}
    //           to build a remote-first global digital marketing agency while
    //           traveling the world."
    //         </h4>

    //         <div className="space-y-4 text-white/70 text-base md:text-lg leading-relaxed font-light">
    //           <p>
    //             After years of grinding as a head chef in Australia, I walked
    //             away from the traditional path to create something better — for
    //             myself and for the businesses I serve.
    //           </p>
    //           <p>
    //             Leveraging my experience in running a restaurant and being a
    //             business owner myself, at Horizon Leap, we combine real-world
    //             hustle with smart AI tools and global execution.
    //           </p>
    //           <p className="text-white font-medium text-xl bg-gradient-to-r from-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
    //             No fluff, no locked-in contracts, just measurable growth.
    //           </p>
    //         </div>

    //         {/* Social Channels Link Bar */}
    //         <div className="pt-6">
    //           <a
    //             href="https://instagram.com/thedan365x"
    //             target="_blank"
    //             rel="noopener noreferrer"
    //             className="inline-flex items-center gap-4 bg-white/5 border border-white/10 hover:border-[#D86646] p-4 rounded-2xl transition-all group"
    //           >
    //             <div className="w-10 h-10 rounded-xl bg-[#D86646]/20 text-[#D86646] flex items-center justify-center group-hover:scale-110 transition-transform">
    //               <Instagram size={20} />
    //             </div>
    //             <div>
    //               <p className="text-xs uppercase tracking-widest text-white/40 font-bold">
    //                 Follow the journey
    //               </p>
    //               <p className="text-sm font-bold text-white group-hover:text-[#F2D05A] transition-colors">
    //                 @thedan365x
    //               </p>
    //             </div>
    //           </a>
    //         </div>
    //       </div>

    //       {/* RIGHT SIDE: Photo Visual Asset Space (5 Columns) */}
    //       <div className="lg:col-span-5 relative group w-full max-w-[450px] mx-auto lg:max-w-none aspect-[4/5]">
    //         {/* Soft decorative background gradient card framing */}
    //         <div className="absolute -inset-2 bg-gradient-to-tr from-[#8F41C9] via-[#D86646] to-[#F2D05A] rounded-3xl opacity-20 group-hover:opacity-40 blur transition duration-700"></div>

    //         {/* Main Visual Image Wrapper */}
    //         <div className="relative w-full h-full bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between p-6">
    //           {/* Top Meta Details Flag */}
    //           <div className="flex justify-between items-start z-10">
    //             <span className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase border border-white/15">
    //               Remote-First Era
    //             </span>
    //             <span className="text-[#F2D05A] bg-[#F2D05A]/10 p-2 rounded-xl">
    //               <Globe size={18} />
    //             </span>
    //           </div>

    //           {/* Placeholder Content Note (Visible until you put your physical img asset path in src) */}
    //           <div className="absolute inset-0 flex items-center justify-center p-8 text-center text-white/30 text-xs">
    //             {/* Once ready, drop <Image src="/path/to/dan.jpg" fill className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" /> here */}
    //             [ Ideal Placement: Photo of Dan Smiling, Laptop + Travel
    //             Environment Vibe ]
    //           </div>

    //           {/* Bottom Info Identity Card Layer */}
    //           <div className="bg-black/60 backdrop-blur-md border border-white/5 rounded-2xl p-4 z-10 mt-auto">
    //             <p className="font-bold text-base">Dan</p>
    //             <p className="text-xs text-[#8F41C9] font-medium tracking-wider uppercase mt-0.5">
    //               Founder & Strategy Director
    //             </p>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </section>
  );
};

export default Founder;
