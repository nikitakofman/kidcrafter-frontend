"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Loader } from "@react-three/drei";
import Island from "./Island";

export default function IslandScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [8, 4, 8], fov: 45 }}
        shadows
        gl={{ 
          antialias: true,
          alpha: true
        }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1.2}
          castShadow
        />
        <pointLight position={[-10, -10, -5]} intensity={0.4} />
        
        <Suspense fallback={null}>
          <Island 
            position={[0, -1.5, 0]}
            scale={2}
            rotation={[0.1, 0, 0]}
          />
          <Environment preset="sunset" />
        </Suspense>
        
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={0.5}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
      <Loader />
    </div>
  );
}