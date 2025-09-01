"use client";

import { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Box, Text } from "@react-three/drei";

function TestScene() {
  const [modelPath] = useState("/three/models/free_low_poly_game_assets.glb");
  const [loadStatus, setLoadStatus] = useState("Checking model...");

  useEffect(() => {
    // Test if the model file is accessible
    fetch(modelPath)
      .then(response => {
        if (response.ok) {
          setLoadStatus(`Model found at ${modelPath} (${response.status})`);
          return response.blob();
        } else {
          setLoadStatus(`Error: Model not found (${response.status})`);
        }
      })
      .then(blob => {
        if (blob) {
          setLoadStatus(`Model size: ${(blob.size / 1024 / 1024).toFixed(2)} MB`);
        }
      })
      .catch(error => {
        setLoadStatus(`Fetch error: ${error.message}`);
      });
  }, [modelPath]);

  return (
    <>
      <Box args={[2, 2, 2]} position={[0, 0, 0]}>
        <meshStandardMaterial color="orange" />
      </Box>
      <Text
        position={[0, 3, 0]}
        fontSize={0.5}
        color="black"
        anchorX="center"
        anchorY="middle"
      >
        {loadStatus}
      </Text>
    </>
  );
}

export default function DebugIsland() {
  return (
    <div style={{ width: "100%", height: "100%", background: "#f5f5f5" }}>
      <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        
        <Suspense fallback={null}>
          <TestScene />
        </Suspense>
        
        <OrbitControls />
        <gridHelper args={[10, 10]} />
        <axesHelper args={[5]} />
      </Canvas>
    </div>
  );
}