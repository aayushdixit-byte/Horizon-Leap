// src/sections/Problem.js
"use client";

const Problem = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-[#000000] text-white">
      <div className="max-w-[1440px] mx-auto">
        {/* Top Header - High Impact */}
        <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20">
          <div className="max-w-3xl">
            <h2 className="text-[#8F41C9] font-bold uppercase tracking-[0.3em] text-sm mb-6">
              01. The Market Gap
            </h2>
            <h3 className="text-5xl md:text-8xl font-extrabold tracking-tighter leading-[0.9]">
              Stop Guessing. <br />
              <span className="bg-gradient-to-r from-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
                Start Growing.
              </span>
            </h3>
          </div>
          <p className="text-xl text-white/50 max-w-md pb-2 italic">
            "The Gold Coast is a crowded local market, and in 2026, simply
            showing up is no longer enough."
          </p>
        </div>

        {/* COMPARISON TABLE - Adding the "Weight" you liked */}
        <div className="grid lg:grid-cols-2 gap-4 mb-4">
          {/* Left: The Problem */}
          <div className="bg-[#111111] p-10 rounded-3xl border border-white/5">
            <h4 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center text-sm">
                ✕
              </span>
              The "Lag Behind" Reality
            </h4>
            <div className="space-y-6">
              <div className="pb-6 border-b border-white/10">
                <p className="text-white/40 text-sm uppercase tracking-widest mb-2 font-bold">
                  Strategy
                </p>
                <p className="text-lg text-white/80">
                  Running ads without a defined strategy, bleeding leads daily.
                </p>
              </div>
              <div className="pb-6 border-b border-white/10">
                <p className="text-white/40 text-sm uppercase tracking-widest mb-2 font-bold">
                  Content
                </p>
                <p className="text-lg text-white/80">
                  Posting random content that doesn't connect or convert.
                </p>
              </div>
              <div className="pb-6 border-b border-white/10">
                <p className="text-white/40 text-sm uppercase tracking-widest mb-2 font-bold">
                  Assets
                </p>
                <p className="text-lg text-white/80">
                  Relying on outdated websites that act as a bottleneck for
                  growth.
                </p>
              </div>
            </div>
          </div>

          {/* Right: The Horizon Leap Solution */}
          <div className="bg-gradient-to-br from-[#8F41C9]/20 to-[#D86646]/20 p-10 rounded-3xl border border-[#8F41C9]/30 relative overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#F2D05A] opacity-5 blur-[100px]"></div>

            <h4 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#F2D05A]/20 text-[#F2D05A] flex items-center justify-center text-sm">
                ✓
              </span>
              The Horizon Leap Engine
            </h4>

            <div className="space-y-8">
              <p className="text-3xl font-light leading-snug text-white">
                We bridge the gap between where you are and{" "}
                <span className="text-[#F2D05A] font-semibold underline decoration-[#F2D05A]/30 underline-offset-8">
                  where you need to be.
                </span>
              </p>

              <div className="p-6 bg-black/40 rounded-2xl border border-white/10">
                <p className="text-lg leading-relaxed text-white/90">
                  We treat your marketing budget as if it were our own, focusing
                  on{" "}
                  <span className="text-[#D86646] font-bold">
                    revenue-generating outcomes
                  </span>{" "}
                  rather than vanity metrics like "likes."
                </p>
              </div>

              <p className="text-white/60">
                Move beyond "random acts of marketing" and build a predictable,
                scalable growth machine.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Banner - Relationship Driven */}
        <div className="mt-4 p-8 bg-[#0a0a0a] border border-white/5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/70 font-medium">
            <span className="text-[#8F41C9] mr-2">✦</span>
            Visionary Strategy. Local Heart. Global Standards.
          </p>
          <div className="h-px flex-grow bg-gradient-to-r from-transparent via-white/10 to-transparent mx-8 hidden md:block"></div>
          <p className="text-white/50 text-sm">
            Focusing on "relationship-driven" marketing for Gold Coast legends.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Problem;
