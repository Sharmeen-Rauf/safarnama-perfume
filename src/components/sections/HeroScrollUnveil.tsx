"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import PerfumeCanvas from "@/components/3d/PerfumeCanvas";

export default function HeroScrollUnveil() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [capOffset, setCapOffset] = useState(0);
  const [capRotation, setCapRotation] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress to 3D cap lift and rotation
  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      // Latest goes from 0 to 1
      setCapOffset(latest * 1.5); // Lifts cap up to 1.5 units
      setCapRotation(latest * Math.PI * 2); // Rotates 360 deg
    });
  }, [scrollYProgress]);

  const opacityText1 = useTransform(scrollYProgress, [0, 0.2, 0.4], [1, 1, 0]);
  const opacityText2 = useTransform(scrollYProgress, [0.35, 0.55, 0.75], [0, 1, 0]);
  const opacityText3 = useTransform(scrollYProgress, [0.7, 0.85, 1], [0, 1, 1]);

  const scaleBottle = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.25, 1.1]);

  return (
    <section
      ref={containerRef}
      className="relative h-[250vh] bg-[#070709] w-full"
    >
      {/* Sticky 3D Viewport */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        {/* 3D Canvas */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{ scale: scaleBottle }}
        >
          <PerfumeCanvas
            liquidColor="#D4AF37"
            labelName="NAQSH"
            capOffset={capOffset}
            capRotation={capRotation}
            floatSpeed={1.0}
            rotationSpeed={0.08}
            cameraPosition={[0, 0, 4.2]}
          />
        </motion.div>

        {/* Floating Story Text Cards Overlay */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pointer-events-none">
          {/* Phase 1 Text */}
          <motion.div
            style={{ opacity: opacityText1 }}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center"
          >
            <h2 className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] mb-3">
              The Unveiling
            </h2>
            <p className="text-3xl md:text-5xl font-serif tracking-tight text-[#F4F1EA]">
              Every fragrance holds a secret.
            </p>
          </motion.div>

          {/* Phase 2 Text (Cap lifts, release mist) */}
          <motion.div
            style={{ opacity: opacityText2 }}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center"
          >
            <span className="px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] tracking-[0.3em] uppercase mb-4">
              Essence Released
            </span>
            <p className="text-3xl md:text-5xl font-serif text-[#F4F1EA] max-w-xl leading-tight">
              Uncap the extraordinary Cambodian Oud & Golden Saffron.
            </p>
          </motion.div>

          {/* Phase 3 Text */}
          <motion.div
            style={{ opacity: opacityText3 }}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center"
          >
            <h3 className="text-3xl md:text-6xl font-serif text-[#F4F1EA]">
              Artisanal Purity.
            </h3>
            <p className="text-sm md:text-lg text-zinc-400 font-light mt-4 max-w-md">
              Hand-poured in small batches, aged to perfection in obsidian glass vaults.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
