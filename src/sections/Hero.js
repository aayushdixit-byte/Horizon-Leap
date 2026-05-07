"use client";

import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import LogoModel from "@/components/LogoModel";
import LogoModelFBX from "@/components/LogoModelFBX";
import MarqueeCross from "@/components/MarqueeCross";

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-[#000000] flex items-center pt-28 pb-20 px-6 md:px-12 overflow-hidden text-white">
      {/* Ambient Glow */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-[#8F41C9] opacity-20 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-[10%] right-[0%] w-[400px] h-[400px] bg-[#F2D05A] opacity-10 blur-[130px] rounded-full"></div>

      <div className="max-w-[1440px] mx-auto w-full z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* LEFT SIDE (TEXT) */}
          <div className="flex flex-col space-y-8 max-w-[700px]">
            <span className="inline-block text-[#F2D05A] font-bold uppercase tracking-[0.25em] text-[13px]">
              Australia’s first AI-integrated agency
            </span>

            <h1 className="text-[55px] md:text-[80px] lg:text-[100px] font-extrabold leading-[0.95] tracking-tighter">
              The Gold Coast is{" "}
              <span className="bg-gradient-to-r from-[#8F41C9] via-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
                Scaling.
              </span>
            </h1>

            <p className="text-xl md:text-2xl font-light text-white/60 leading-relaxed">
              We don't just "do" marketing. We build high-performance growth
              engines for Gold Coast businesses.
            </p>

            <div className="pt-10 flex flex-col sm:flex-row gap-6">
              <Link
                href="#contact"
                className="bg-gradient-to-r from-[#8F41C9] to-[#D86646] text-white font-bold px-12 py-5 rounded-full text-lg hover:scale-105 transition-transform text-center"
              >
                Book Your Free $4,000 Strategy Session
              </Link>

              <Link
                href="#work"
                className="border border-white/20 hover:border-[#F2D05A] text-white font-bold px-12 py-5 rounded-full text-lg transition-colors text-center"
              >
                View Our Case Studies
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE (3D MODEL) */}
          <div className="w-full lg:w-[50%] h-[400px] md:h-[500px]">
            {/* <Canvas camera={{ position: [8, 0, 8], fov: 50 }}>
              <ambientLight intensity={1.2} />
              <directionalLight position={[5, 5, 5]} intensity={1.5} />

              <Suspense fallback={null}>
                <LogoModelFBX />
              </Suspense>
            </Canvas> */}
            <MarqueeCross />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
