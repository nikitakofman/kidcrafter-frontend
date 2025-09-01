"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Stage } from "@react-three/drei";
import * as THREE from "three";

function IslandModel({ url }: { url: string }) {
  const meshRef = useRef<THREE.Group>(null);
  
  try {
    const { scene } = useGLTF(url);
    
    useFrame((state, delta) => {
      if (meshRef.current) {
        meshRef.current.rotation.y += delta * 0.2;
      }
    });
    
    return (
      <group ref={meshRef}>
        <primitive object={scene} scale={1} />
      </group>
    );
  } catch (error) {
    console.error("Error loading model:", error);
    return (
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="red" />
      </mesh>
    );
  }
}

export default function WorkingIsland() {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <Canvas
        shadows
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{ preserveDrawingBuffer: true }}
      >
        <color attach="background" args={["#f0f0f0"]} />
        
        <Stage
          intensity={1}
          environment="sunset"
          shadows={{ type: "contact", opacity: 0.2, blur: 3 }}
          adjustCamera={false}
        >
          <IslandModel url="/three/models/island.glb" />
        </Stage>
        
        <OrbitControls
          makeDefault
          autoRotate
          autoRotateSpeed={0.5}
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2}
          enableZoom={false}
          enablePan={false}
        />
      </Canvas>
    </div>
  );
}

// Preload the model
useGLTF.preload("/three/models/island.glb");