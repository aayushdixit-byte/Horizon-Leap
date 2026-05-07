// src/sections/AboutFAQ.js
"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const AboutFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "Why should I care about AI in my marketing?",
      a: "In 2026, AI is not just a tool; it's the environment. From how Google ranks your site to how Facebook targets your ads, AI is at the core. We use AI to accelerate your results, not to replace the 'soul' of your brand.",
    },
    {
      q: "How long does it take to see results?",
      a: "Paid Ads and Social Media can drive leads within days. SEO is a long-term asset that compounds over 6–12 months. We use an omnichannel approach so you get immediate 'quick wins' while building long-term value.",
    },
    {
      q: "Do you work with small startups or just big brands?",
      a: "We scale with you. Whether you are a solo entrepreneur in Burleigh or a multi-location group in Surfers Paradise, our packages are designed to be flexible and results-oriented.",
    },
  ];

  return (
    <section
      id="faq"
      className="py-24 px-6 md:px-12 bg-[#000000] text-white border-t border-white/5"
    >
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2 gap-20">
        {/* Left Side: About Horizon Leap */}
        <div className="space-y-8">
          <div>
            <h2 className="text-[#8F41C9] font-bold uppercase tracking-[0.3em] text-sm mb-6">
              05. Our Identity
            </h2>
            <h3 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              Visionary Strategy. <br />
              <span className="text-white/40 font-light">Local Heart.</span>
            </h3>
          </div>

          <div className="space-y-6 text-lg text-white/70 leading-relaxed max-w-xl">
            <p>
              Horizon Leap was founded on the belief that Gold Coast businesses
              deserve better than "cookie-cutter" marketing[cite: 55]. We
              combine the "individual approach" of a boutique agency with the
              "global experience" required to scale in a borderless digital
              world[cite: 57].
            </p>
            <p>
              Our mission is to make the digital landscape bright and the human
              experience brighter[cite: 58]. We lead with purpose, focusing on{" "}
              <span className="text-[#F2D05A]">relationship-driven</span>{" "}
              marketing that creates lasting connections[cite: 59].
            </p>
          </div>

          <div className="pt-8 grid grid-cols-2 gap-8 border-t border-white/10">
            <div>
              <p className="text-3xl font-bold text-white">100%</p>
              <p className="text-sm uppercase tracking-widest text-white/40">
                Transparency
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">KPI</p>
              <p className="text-sm uppercase tracking-widest text-white/40">
                Driven Service
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: FAQ Accordion */}
        <div className="space-y-6">
          <h4 className="text-2xl font-bold mb-10">
            Frequently Asked Questions
          </h4>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`border rounded-2xl transition-all duration-300 ${openIndex === index ? "border-[#8F41C9] bg-[#8F41C9]/5" : "border-white/10 bg-[#0a0a0a]"}`}
              >
                <button
                  className="w-full p-6 flex items-center justify-between text-left"
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                >
                  <span className="text-lg font-bold pr-4">{faq.q}</span>
                  {openIndex === index ? (
                    <Minus className="text-[#F2D05A]" />
                  ) : (
                    <Plus className="text-white/40" />
                  )}
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-6 text-white/60 leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Final Lead Magnet Callout */}
          <div className="mt-12 p-8 bg-gradient-to-br from-[#D86646]/20 to-transparent rounded-2xl border border-[#D86646]/30">
            <p className="text-sm font-bold text-[#D86646] uppercase tracking-widest mb-2">
              Ready to take the leap?
            </p>
            <p className="text-white/80 mb-6">
              Get your custom roadmap today with our $4,000 strategy session.
            </p>
            <button className="text-white font-bold flex items-center gap-2 hover:gap-4 transition-all">
              Book Now <span className="text-[#F2D05A]">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutFAQ;
