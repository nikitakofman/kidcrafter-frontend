"use client";

import React, { Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Html } from "@react-three/drei";
import * as THREE from "three";

function IslandModel() {
  const { scene } = useGLTF("/three/models/island.glb");
  const meshRef = React.useRef<THREE.Object3D>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1;
    }
  });
  
  return (
    <primitive 
      ref={meshRef}
      object={scene} 
      scale={2} 
      position={[0, -1, 0]} 
    />
  );
}

export default function SimpleIslandScene() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-blue-50/50 to-purple-50/50 rounded-lg">
      <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, 0, -10]} intensity={0.5} color="#ff9999" />
        
        <Suspense fallback={
          <Html center>
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
              <p className="mt-2 text-sm text-gray-600">Chargement...</p>
            </div>
          </Html>
        }>
          <IslandModel />
        </Suspense>
        
        <OrbitControls 
          autoRotate 
          autoRotateSpeed={1} 
          enableZoom={false}
          enablePan={false}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/three/models/island.glb");