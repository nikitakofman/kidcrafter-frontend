"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface IslandProps {
  position?: [number, number, number];
  scale?: number | [number, number, number];
  rotation?: [number, number, number];
}

export default function Island({ 
  position = [0, 0, 0], 
  scale = 1,
  rotation = [0, 0, 0]
}: IslandProps) {
  const meshRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/three/models/island.glb");

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group ref={meshRef} position={position} rotation={rotation}>
      <primitive object={scene} scale={scale} />
    </group>
  );
}

useGLTF.preload("/three/models/island.glb");