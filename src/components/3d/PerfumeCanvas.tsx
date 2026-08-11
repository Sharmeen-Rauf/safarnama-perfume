"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import {
  EffectComposer,
  Bloom,
  Vignette,
  Noise,
} from "@react-three/postprocessing";
import PerfumeBottle from "./PerfumeBottle";

interface PerfumeCanvasProps {
  liquidColor?: string;
  labelName?: string;
  capOffset?: number;
  capRotation?: number;
  floatSpeed?: number;
  rotationSpeed?: number;
  cameraPosition?: [number, number, number];
  enablePostProcessing?: boolean;
}

export default function PerfumeCanvas({
  liquidColor = "#D4AF37",
  labelName = "NAQSH",
  capOffset = 0,
  capRotation = 0,
  floatSpeed = 1.5,
  rotationSpeed = 0.2,
  cameraPosition = [0, 0, 5],
  enablePostProcessing = true,
}: PerfumeCanvasProps) {
  return (
    <div className="w-full h-full relative pointer-events-auto">
      <Canvas
        camera={{ position: cameraPosition, fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          {/* Studio Lighting Setup */}
          <ambientLight intensity={0.6} />

          {/* Warm Key Light */}
          <directionalLight
            position={[5, 8, 5]}
            intensity={1.8}
            color="#FFF2D6"
            castShadow
          />

          {/* Cool Rim Light for Glass Highlights */}
          <directionalLight
            position={[-5, -2, -5]}
            intensity={1.2}
            color="#80B0D0"
          />

          {/* Gold Accent Light from below */}
          <pointLight position={[0, -3, 2]} intensity={2.5} color="#D4AF37" />

          {/* Dynamic Lightformer Reflections */}
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 0, 1]}>
              <Lightformer
                form="rect"
                intensity={4}
                position={[10, 5, -10]}
                scale={[10, 5, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={2}
                position={[-10, 2, -5]}
                scale={[10, 10, 1]}
                target={[0, 0, 0]}
              />
            </group>
          </Environment>

          {/* 3D Bottle */}
          <PerfumeBottle
            liquidColor={liquidColor}
            labelName={labelName}
            capOffset={capOffset}
            capRotation={capRotation}
            floatSpeed={floatSpeed}
            rotationSpeed={rotationSpeed}
          />

          {/* Soft Ground Contact Shadow */}
          <ContactShadows
            position={[0, -2.1, 0]}
            opacity={0.65}
            scale={7}
            blur={2.2}
            far={4}
            color="#000000"
          />

          {/* Post Processing Effects */}
          {enablePostProcessing && (
            <EffectComposer>
              <Bloom
                luminanceThreshold={0.7}
                luminanceSmoothing={0.9}
                height={300}
                intensity={0.4}
              />
              <Noise opacity={0.025} />
              <Vignette eskil={false} offset={0.1} darkness={0.8} />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
