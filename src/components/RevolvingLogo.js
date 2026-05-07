"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, PerspectiveCamera } from "@react-three/drei";

const TEXT = "TAKE THE LEAP • ";

function Ring({ radius = 4, speed = 0.5, tilt = 0 }) {
  const groupRef = useRef();

  const text = useMemo(() => TEXT.repeat(5), []);
  const chars = useMemo(() => text.split(""), [text]);
  const total = chars.length;

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * speed;
    }
  });

  return (
    <group ref={groupRef} rotation={[0, 0, tilt]}>
      {chars.map((char, i) => {
        const angle = (i / total) * Math.PI * 2;

        return (
          <Text
            key={i}
            position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
            fontSize={0.45}
            color="white"
            anchorX="center"
            anchorY="middle"
            // font="https://threejs.org/examples/fonts/helvetiker_bold.typeface.json"
            onUpdate={(self) => {
              // Step 1: look at center
              self.lookAt(0, 0, 0);

              // Step 2: flip to face outward
              self.rotateY(Math.PI);
            }}
          >
            {char}
          </Text>
        );
      })}
    </group>
  );
}

function Scene() {
  const tilt = 0.35;

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={40} />
      <ambientLight intensity={1} />

      <Ring radius={4} speed={0.6} tilt={tilt} />
      {/* <Ring radius={4} speed={-0.6} tilt={-tilt} /> */}

      <mesh>
        <sphereGeometry args={[3.5, 32, 32]} />
        <meshBasicMaterial color="black" />
      </mesh>
    </>
  );
}

export default function RevolvingLogo() {
  return (
    <div className="w-full h-[600px] bg-black">
      <Canvas gl={{ antialias: true }}>
        <Scene />
      </Canvas>
    </div>
  );
}

// "use client";

// import React, { useRef, useMemo } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { Text, PerspectiveCamera } from "@react-three/drei";
// import * as THREE from "three";

// const TEXT = "TAKE THE LEAP • ";

// function Ring({ radius = 4, speed = 0.5, tilt = 0 }) {
//   const groupRef = useRef();

//   // Clean repetition (not too heavy)
//   const text = useMemo(() => TEXT.repeat(5), []);
//   const chars = useMemo(() => text.split(""), [text]);
//   const total = chars.length;

//   // Smooth rotation (whole ring)
//   useFrame((_, delta) => {
//     if (groupRef.current) {
//       groupRef.current.rotation.y += delta * speed;
//     }
//   });

//   return (
//     <group ref={groupRef} rotation={[0, 0, tilt]}>
//       {chars.map((char, i) => {
//         const angle = (i / total) * Math.PI * 2;

//         return (
//           <Text
//             key={i}
//             position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
//             rotation={[0, -angle + Math.PI / 2, 0]}
//             fontSize={0.45}
//             color="white"
//             anchorX="center"
//             anchorY="middle"
//             // font="https://threejs.org/examples/fonts/helvetiker_bold.typeface.json"
//           >
//             {char}
//           </Text>
//         );
//       })}
//     </group>
//   );
// }

// function Scene() {
//   const tilt = 0.35; // tilt angle

//   return (
//     <>
//       {/* Camera */}
//       <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={40} />

//       {/* Lights (important for visibility) */}
//       <ambientLight intensity={1} />

//       {/* Rings */}
//       <Ring radius={4} speed={0.6} tilt={tilt} />
//       <Ring radius={4} speed={-0.6} tilt={-tilt} />

//       {/* Optional dark core */}
//       <mesh>
//         <sphereGeometry args={[3.5, 32, 32]} />
//         <meshBasicMaterial color="black" />
//       </mesh>
//     </>
//   );
// }

// export default function RevolvingLogo() {
//   return (
//     <div className="w-full h-[600px] bg-black">
//       <Canvas gl={{ antialias: true }}>
//         <Scene />
//       </Canvas>
//     </div>
//   );
// }
