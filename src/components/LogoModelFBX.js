"use client";

import { useFBX, useAnimations } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function LogoModelFBX() {
  const group = useRef();
  const fbx = useFBX("/new_logo.fbx");
  const { animations } = fbx;
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    console.log("FBX animations:", animations);

    // Center model
    const box = new THREE.Box3().setFromObject(fbx);
    const center = box.getCenter(new THREE.Vector3());
    fbx.position.sub(center);

    // Play animation
    if (actions) {
      Object.values(actions).forEach((action) => action.play());
    }
  }, [fbx, actions, animations]);

  useEffect(() => {
    fbx.traverse((child) => {
      if (child.isMesh) {
        console.log("Found mesh:", child.name, child.visible);
      }
    });
  }, [fbx]);

  return <primitive ref={group} object={fbx} scale={0.01} />;
}
