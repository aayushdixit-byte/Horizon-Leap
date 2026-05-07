"use client";
import { useGLTF } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function LogoModel() {
  const group = useRef();
  const { scene } = useGLTF("/slow.glb");

  useEffect(() => {
    console.log(scene);

    // 🔥 FORCE CENTERING USING BOUNDING BOX
    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());

    scene.position.sub(center); // move model to center
  }, [scene]);

  return <primitive ref={group} object={scene} scale={0.5} />;
}

// "use client";
// import { useGLTF, useAnimations } from "@react-three/drei";
// import { useEffect, useRef } from "react";
// import { useFrame } from "@react-three/fiber";

// export default function LogoModel() {
//   const group = useRef();
//   const { scene, animations } = useGLTF("/slow.glb");
//   const { actions } = useAnimations(animations, group);

//   console.log("these are scenes and animations");
//   console.log(scene, animations);
//   useEffect(() => {
//     if (actions) {
//       //   Object.values(actions).forEach((action) => action.play());
//     }
//   }, [actions]);

//   useFrame(() => {
//     if (group.current) {
//       group.current.rotation.y += 0.01;
//     }
//   });

//   useEffect(() => {
//     scene.position.set(0, 0, 0);
//   }, [scene]);

//   //   return <primitive ref={group} object={scene} scale={2} />;
//   return <primitive ref={group} object={scene} scale={10} />;
// }
