"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, useGLTF } from "@react-three/drei";
import { useLoader } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

function Island() {
  // Using the basic loader approach from the docs
  const gltf = useLoader(GLTFLoader, "/three/models/island.glb");
  
  return (
    <primitive 
      object={gltf.scene} 
      scale={2}
      position={[0, -1.5, 0]}
      rotation={[0, 0, 0]}
    />
  );
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}

export default function IslandCanvas() {
  return (
    <Canvas
      camera={{ position: [6, 4, 6], fov: 45 }}
      style={{ width: "100%", height: "100%" }}
    >
      {/* Lighting setup as per documentation */}
      <ambientLight intensity={Math.PI / 2} />
      <spotLight
        position={[10, 10, 10]}
        angle={0.15}
        penumbra={1}
        decay={0}
        intensity={Math.PI}
      />
      <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
      
      <Suspense fallback={<LoadingFallback />}>
        <Island />
        <Environment preset="sunset" />
      </Suspense>
      
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </Canvas>
  );
}