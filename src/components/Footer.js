"use client";

import { useState } from "react";
import { Phone, Mail, Briefcase, User, Send, Globe } from "lucide-react";

const Footer = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    businessType: "",
    countryCode: "+61",
    phone: "",
    email: "",
  });

  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        // Reset form fields
        setFormData({
          firstName: "",
          lastName: "",
          businessType: "",
          countryCode: "+61",
          phone: "",
          email: "",
        });
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <footer
      id="contact"
      className="bg-[#000000] text-white pt-24 pb-12 px-6 md:px-12 border-t border-white/5 relative overflow-hidden"
    >
      {/* Dynamic Background Glow matching logo */}
      <div className="absolute bottom-0 right-[-10%] w-[500px] h-[500px] bg-[#F2D05A]/5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute top-[20%] left-[-15%] w-[450px] h-[450px] bg-[#8F41C9]/5 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* LEFT SIDE: Headings and Context (5 Columns) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-32">
            <span className="inline-block text-[#8F41C9] font-bold uppercase tracking-[0.25em] text-xs md:text-sm">
              06. Take Action
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-[1.05]">
              Ready to Take <br />
              <span className="bg-gradient-to-r from-[#8F41C9] via-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
                the Leap?
              </span>
            </h2>
            <p className="text-lg text-white/60 font-light leading-relaxed max-w-md">
              Book your free strategy call today and discover exactly how we can
              grow your business. No strings attached, just pure actionable
              strategy.
            </p>

            <div className="pt-6 space-y-3 text-sm text-white/40 font-medium tracking-wide">
              <p>✓ 100% Confidential</p>
              <p>✓ Custom Marketing Audit Included ($497 Value)</p>
              <p>✓ Work Directly with Experienced Marketers</p>
            </div>
          </div>

          {/* RIGHT SIDE: Interactive Lead Capture Form (7 Columns) */}
          <div className="lg:col-span-7 w-full">
            <div className="bg-[#0a0a0a] border border-white/5 p-8 md:p-12 rounded-3xl relative">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 font-bold flex items-center gap-2">
                      <User size={12} /> First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-[#8F41C9] transition-colors text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 font-bold flex items-center gap-2">
                      <User size={12} /> Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-[#8F41C9] transition-colors text-sm"
                    />
                  </div>
                </div>

                {/* Type of Business Field */}
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/40 font-bold flex items-center gap-2">
                    <Briefcase size={12} /> Type of Business
                  </label>
                  <input
                    type="text"
                    name="businessType"
                    required
                    value={formData.businessType}
                    onChange={handleChange}
                    placeholder="E-commerce, Real Estate, Restaurant, etc."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-[#D86646] transition-colors text-sm"
                  />
                </div>

                {/* Email Address Field */}
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/40 font-bold flex items-center gap-2">
                    <Mail size={12} /> Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-[#F2D05A] transition-colors text-sm"
                  />
                </div>

                {/* Phone Number with Country Code Dropdown Container */}
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/40 font-bold flex items-center gap-2">
                    <Phone size={12} /> Phone Number
                  </label>
                  <div className="flex gap-3">
                    {/* Country Code Select Dropdown */}
                    <div className="relative shrink-0">
                      <select
                        name="countryCode"
                        value={formData.countryCode}
                        onChange={handleChange}
                        className="bg-white/5 border border-white/10 rounded-xl pl-4 pr-8 py-3.5 text-white focus:outline-none focus:border-[#8F41C9] transition-colors text-sm appearance-none cursor-pointer h-full"
                      >
                        <option value="+61" className="bg-[#0a0a0a]">
                          +61 (AU)
                        </option>
                        <option value="+1" className="bg-[#0a0a0a]">
                          +1 (US)
                        </option>
                        <option value="+44" className="bg-[#0a0a0a]">
                          +44 (UK)
                        </option>
                        <option value="+91" className="bg-[#0a0a0a]">
                          +91 (IN)
                        </option>
                        <option value="+971" className="bg-[#0a0a0a]">
                          +971 (AE)
                        </option>
                      </select>
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/40 text-xs">
                        ▼
                      </div>
                    </div>
                    {/* Physical Phone Number Entry */}
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="0400 000 000"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-[#8F41C9] transition-colors text-sm"
                    />
                  </div>
                </div>

                {/* Submit Action Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full bg-gradient-to-r from-[#8F41C9] via-[#D86646] to-[#F2D05A] text-white font-extrabold py-4 rounded-xl text-base hover:opacity-90 transition-opacity flex items-center justify-center gap-2 group shadow-[0_0_30px_rgba(216,102,70,0.15)]"
                  >
                    {status === "sending"
                      ? "Sending..."
                      : status === "success"
                        ? "Call Booked! ✓"
                        : "Book Free Strategy Call"}
                    <Send
                      size={16}
                      className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Global Footer Subtext Base Link */}
        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/30">
          <p>© {new Date().getFullYear()} Horizon Leap. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#results" className="hover:text-white transition-colors">
              Results
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
