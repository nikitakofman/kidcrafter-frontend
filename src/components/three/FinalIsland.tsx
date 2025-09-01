"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function Island() {
  const { scene } = useGLTF("/three/models/low_poly_city.glb");
  const islandRef = useRef<THREE.Group>(null);
  
  // Gentle rotation animation
  useFrame((state, delta) => {
    if (islandRef.current) {
      islandRef.current.rotation.y += delta * 0.1;
    }
  });
  
  return (
    <group ref={islandRef}>
      <primitive 
        object={scene} 
        scale={0.15} 
        position={[0, -0.5, 0]}
        rotation={[0, 0, 0]}
      />
    </group>
  );
}

function LoadingBox() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#F89A54" />
    </mesh>
  );
}

export default function FinalIsland() {
  return (
    <div style={{ 
      width: "100%", 
      height: "100%", 
      position: "relative"
    }}>
      <Canvas
        shadows
        camera={{ position: [4, 2, 4], fov: 50 }}
        style={{ 
          background: "transparent"
        }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-5, 5, -5]} intensity={0.5} />
        
        <Suspense fallback={<LoadingBox />}>
          <Island />
          <Environment preset="sunset" />
        </Suspense>
        
        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.4}
          scale={10}
          blur={2.5}
          far={4}
        />
        
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.5}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}

// Preload the model
useGLTF.preload("/three/models/low_poly_city.glb");