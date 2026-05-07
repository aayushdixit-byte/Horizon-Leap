"use client";
import React from "react";

const MarqueeCross = () => {
  const text = "TAKE THE LEAP TAKE THE LEAP TAKE THE LEAP TAKE THE LEAP ";

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      {/* 1. Bebas Neue & Keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');

        @keyframes marquee-forward {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee {
          animation: marquee-forward 22s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 22s linear infinite;
        }
      `}</style>

      {/* 2. Container with Vanishing Mask */}
      <div
        className="relative flex h-full w-full items-center justify-center"
        style={{
          maskImage: "radial-gradient(circle, black 35%, transparent 90%)",
          WebkitMaskImage:
            "radial-gradient(circle, black 35%, transparent 90%)",
        }}
      >
        {/* 3. Central Ambient Glows (Matches the text gradient) */}
        {/* <div className="absolute w-64 h-64 bg-[#8F41C9] rounded-full blur-[100px] opacity-40 left-1/2 top-1/2 -translate-x-full -translate-y-1/2 z-0"></div>
        <div className="absolute w-64 h-64 bg-[#F2D05A] rounded-full blur-[100px] opacity-30 left-1/2 top-1/2 translate-x-0 -translate-y-1/2 z-0"></div> */}

        {/* Strip 1: Down-Slant (Gradient Text) */}
        <div className="absolute rotate-[25deg] w-[250%] py-3 border-y border-white/5 z-10">
          <div className="flex whitespace-nowrap">
            <div className="animate-marquee flex">
              <span className="text-6xl md:text-6xl font-bold uppercase px-4 font-['Bebas_Neue'] tracking-[0.1em] bg-gradient-to-r from-[#8F41C9] via-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
                {text}
              </span>
              <span className="text-6xl md:text-6xl font-bold uppercase px-4 font-['Bebas_Neue'] tracking-[0.1em] bg-gradient-to-r from-[#8F41C9] via-[#D86646] to-[#F2D05A] bg-clip-text text-transparent">
                {text}
              </span>
            </div>
          </div>
        </div>

        {/* Strip 2: Up-Slant (Gradient Text) */}
        <div className="absolute rotate-[-25deg] w-[250%] py-3 border-y border-white/5 z-10">
          <div className="flex whitespace-nowrap">
            <div className="animate-marquee-reverse flex">
              <span className="text-6xl md:text-6xl font-bold uppercase px-4 font-['Bebas_Neue'] tracking-[0.1em] bg-gradient-to-r from-[#F2D05A] via-[#D86646] to-[#8F41C9] bg-clip-text text-transparent">
                {text}
              </span>
              <span className="text-6xl md:text-6xl font-bold uppercase px-4 font-['Bebas_Neue'] tracking-[0.1em] bg-gradient-to-r from-[#F2D05A] via-[#D86646] to-[#8F41C9] bg-clip-text text-transparent">
                {text}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarqueeCross;

// "use client";
// import React from "react";

// const MarqueeCross = () => {
//   const text = "TAKE THE LEAP TAKE THE LEAP TAKE THE LEAP TAKE THE LEAP ";

//   return (
//     /* The 'mask-image' below is the secret sauce for the vanishing effect */
//     <div
//       className="relative flex h-full w-full items-center justify-center overflow-hidden "
//       style={{
//         maskImage: "radial-gradient(circle, black 10%, transparent 80%)",
//         WebkitMaskImage: "radial-gradient(circle, black 10%, transparent 80%)",
//       }}
//     >
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');

//         @keyframes marquee-forward {
//           0% { transform: translateX(0%); }
//           100% { transform: translateX(-50%); }
//         }
//         @keyframes marquee-reverse {
//           0% { transform: translateX(-50%); }
//           100% { transform: translateX(0%); }
//         }
//         .animate-marquee {
//           animation: marquee-forward 20s linear infinite;
//         }
//         .animate-marquee-reverse {
//           animation: marquee-reverse 20s linear infinite;
//         }
//       `}</style>

//       <div className="relative flex w-full items-center justify-center">
//         {/* Strip 1: Forward Motion */}
//         <div className="absolute rotate-[25deg] w-[250%] py-2 border-y border-white/5">
//           <div className="flex whitespace-nowrap">
//             <div className="animate-marquee flex">
//               <span className="text-6xl md:text-6xl font-bold uppercase text-white px-4 font-['Bebas_Neue'] tracking-widest">
//                 {text}
//               </span>
//               <span className="text-6xl md:text-6xl font-bold uppercase text-white px-4 font-['Bebas_Neue'] tracking-widest">
//                 {text}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Strip 2: Reverse Motion */}
//         <div className="absolute rotate-[-25deg] w-[250%] py-2 border-y border-white/5">
//           <div className="flex whitespace-nowrap">
//             <div className="animate-marquee-reverse flex">
//               <span className="text-6xl md:text-6xl font-bold uppercase text-white px-4 font-['Bebas_Neue'] tracking-widest">
//                 {text}
//               </span>
//               <span className="text-6xl md:text-6xl font-bold uppercase text-white px-4 font-['Bebas_Neue'] tracking-widest">
//                 {text}
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MarqueeCross;
