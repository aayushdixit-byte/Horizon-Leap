// src/app/page.js
import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import Problem from "@/sections/Problem";
import RevolvingLogo from "@/components/RevolvingLogo";
import Services from "@/sections/Services";
import Methodology from "@/sections/Methodology";
import TrustBar from "@/sections/TrustBar";
import AboutFAQ from "@/sections/AboutFAQ";
import Footer from "@/components/Footer";
import Founder from "@/sections/Founder";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      {/* <Problem /> */}
      <Services />
      <Founder />
      {/* <Methodology /> */}
      <TrustBar />
      <AboutFAQ />
      <Footer />
      {/* <div className="w-full h-[40vh] lg:h-[70vh] border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl shadow-rose-950/20">
        <RevolvingLogo />
      </div> */}

      {/* Remaining sections from the directory structure will go here:
        <Services />
        ...
      */}
    </main>
  );
}
