"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sparkles, Text } from "@react-three/drei";
import * as THREE from "three";

interface PerfumeBottleProps {
  liquidColor?: string;
  labelName?: string;
  capOffset?: number; // Distance cap lifts up (0 to 2 units)
  capRotation?: number; // Cap rotation angle
  floatSpeed?: number;
  rotationSpeed?: number;
  mouseParallax?: boolean;
}

export default function PerfumeBottle({
  liquidColor = "#D4AF37",
  labelName = "NAQSH",
  capOffset = 0,
  capRotation = 0,
  floatSpeed = 1.5,
  rotationSpeed = 0.2,
  mouseParallax = true,
}: PerfumeBottleProps) {
  const groupRef = useRef<THREE.Group>(null);
  const capGroupRef = useRef<THREE.Group>(null);
  const liquidMaterialRef = useRef<THREE.MeshStandardMaterial>(null);

  // Mouse tilt tracking
  useFrame((state, delta) => {
    if (groupRef.current) {
      // Continuous slow rotation
      groupRef.current.rotation.y += delta * rotationSpeed;

      // Mouse tilt parallax
      if (mouseParallax) {
        const targetX = (state.pointer.x * Math.PI) / 12;
        const targetY = (state.pointer.y * Math.PI) / 12;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          targetY,
          0.05
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          -targetX,
          0.05
        );
      }
    }

    // Cap smooth lift translation
    if (capGroupRef.current) {
      capGroupRef.current.position.y = THREE.MathUtils.lerp(
        capGroupRef.current.position.y,
        1.85 + capOffset,
        0.1
      );
      capGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        capGroupRef.current.rotation.y,
        capRotation,
        0.1
      );
    }
  });

  return (
    <Float
      speed={floatSpeed}
      rotationIntensity={0.2}
      floatIntensity={0.4}
      floatingRange={[-0.1, 0.1]}
    >
      <group ref={groupRef} position={[0, -0.2, 0]}>
        {/* Floating Gold Sand Particles around bottle */}
        <Sparkles
          count={70}
          scale={[4.5, 5.5, 4.5]}
          size={2.5}
          speed={0.4}
          color="#D4AF37"
          opacity={0.6}
        />

        {/* 1. OUTER HEAVY GLASS BOTTLE BODY */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.9, 0.9, 2.4, 32, 1, false]} />
          <meshPhysicalMaterial
            transmission={0.96}
            opacity={1}
            transparent
            roughness={0.04}
            ior={1.52}
            thickness={1.4}
            clearcoat={1}
            clearcoatRoughness={0.02}
            color="#FFFFFF"
            attenuationColor={liquidColor}
            attenuationDistance={1.2}
            specularIntensity={1.5}
          />
        </mesh>

        {/* 2. INNER LIQUID VOLUME */}
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.74, 0.74, 2.05, 32]} />
          <meshPhysicalMaterial
            ref={liquidMaterialRef}
            color={liquidColor}
            transmission={0.45}
            transparent
            opacity={0.85}
            roughness={0.1}
            ior={1.33}
            metalness={0.1}
          />
        </mesh>

        {/* 3. METALLIC GOLD NECK COLLAR & PUMP */}
        <group position={[0, 1.4, 0]}>
          {/* Gold Collar Base */}
          <mesh castShadow>
            <cylinderGeometry args={[0.42, 0.55, 0.35, 32]} />
            <meshStandardMaterial
              color="#D4AF37"
              metalness={0.95}
              roughness={0.15}
            />
          </mesh>
          {/* Atomizer Pump Nozzle */}
          <mesh position={[0, 0.25, 0]} castShadow>
            <cylinderGeometry args={[0.18, 0.18, 0.25, 24]} />
            <meshStandardMaterial
              color="#E5D3B3"
              metalness={0.98}
              roughness={0.1}
            />
          </mesh>
        </group>

        {/* 4. FACETED HEAVY GLASS CAP (UNSCREWS & LIFTS ON SCROLL) */}
        <group ref={capGroupRef} position={[0, 1.85, 0]}>
          {/* Outer Cap Crystal */}
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.5, 0.5, 0.7, 8]} />
            <meshPhysicalMaterial
              transmission={0.92}
              transparent
              roughness={0.05}
              ior={1.6}
              thickness={1.1}
              color="#F8F8F8"
              clearcoat={1}
            />
          </mesh>
          {/* Inner Gold Core in Cap */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 0.5, 16]} />
            <meshStandardMaterial
              color="#D4AF37"
              metalness={0.92}
              roughness={0.18}
            />
          </mesh>
        </group>

        {/* 5. EMBOSSED METALLIC GOLD BRAND LABEL TAG */}
        <group position={[0, 0.05, 0.92]}>
          {/* Plate */}
          <mesh castShadow>
            <boxGeometry args={[1.2, 1.4, 0.02]} />
            <meshStandardMaterial
              color="#0F0F13"
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
          {/* Gold Trim Border */}
          <mesh position={[0, 0, 0.005]}>
            <boxGeometry args={[1.24, 1.44, 0.01]} />
            <meshStandardMaterial
              color="#D4AF37"
              metalness={0.95}
              roughness={0.1}
            />
          </mesh>
          {/* Brand Text Header */}
          <Text
            position={[0, 0.38, 0.025]}
            fontSize={0.11}
            color="#D4AF37"
            font="https://fonts.gstatic.com/s/cinzel/v19/8vIJ7ww63mVu7gt78UbX.woff"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.2}
          >
            SARFARANGA
          </Text>
          {/* Scent Name */}
          <Text
            position={[0, 0.05, 0.025]}
            fontSize={0.22}
            color="#F4F1EA"
            font="https://fonts.gstatic.com/s/cinzel/v19/8vIJ7ww63mVu7gt78UbX.woff"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.15}
          >
            {labelName}
          </Text>
          {/* Sub-label */}
          <Text
            position={[0, -0.35, 0.025]}
            fontSize={0.06}
            color="#D4AF37"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.3}
          >
            EAU DE PARFUM
          </Text>
        </group>
      </group>
    </Float>
  );
}
