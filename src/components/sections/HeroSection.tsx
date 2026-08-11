"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import PerfumeCanvas from "@/components/3d/PerfumeCanvas";
import { useCursorStore } from "@/store/useCursorStore";

export default function HeroSection() {
  const { setCursor, resetCursor } = useCursorStore();

  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#070709]">
      {/* Ambient Radial Background Gradient */}
      <div className="absolute inset-0 bg-radial from-[#D4AF37]/10 via-[#070709]/70 to-[#070709] pointer-events-none" />

      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <PerfumeCanvas
          liquidColor="#D4AF37"
          labelName="NAQSH"
          floatSpeed={1.8}
          rotationSpeed={0.15}
          cameraPosition={[0, 0, 4.8]}
        />
      </div>

      {/* Hero HTML Content Overlay */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center justify-between h-full py-32 pointer-events-none">
        <div className="space-y-6 max-w-3xl mt-auto">
          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass-card border border-[#D4AF37]/30"
          >
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#E5D3B3]">
              Haute Parfumerie • Sarfaranga Cold Desert
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif tracking-tight leading-[1.08] text-[#F4F1EA]"
          >
            Scent is a language.
            <span className="block italic font-normal text-[#D4AF37] mt-2">
              Speak without saying a word.
            </span>
          </motion.h1>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center gap-5 mt-10 pointer-events-auto"
        >
          <Link
            href="/shop"
            className="group relative px-8 py-4 bg-[#D4AF37] text-[#070709] font-medium text-xs tracking-[0.25em] uppercase rounded-none overflow-hidden transition-transform duration-300 hover:scale-105"
            onMouseEnter={() => setCursor("hover")}
            onMouseLeave={resetCursor}
          >
            <span className="relative z-10 font-semibold">
              Discover the Collection
            </span>
            <div className="absolute inset-0 bg-[#F4F1EA] transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          </Link>

          <Link
            href="/story"
            className="px-8 py-4 glass-card text-[#F4F1EA] hover:text-[#D4AF37] font-medium text-xs tracking-[0.25em] uppercase border border-white/20 transition-all duration-300 hover:border-[#D4AF37]/50"
            onMouseEnter={() => setCursor("explore", "EXPLORE")}
            onMouseLeave={resetCursor}
          >
            Explore the Story
          </Link>
        </motion.div>

        {/* Scroll CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-col items-center gap-2 text-zinc-500 mt-auto pointer-events-auto"
        >
          <span className="text-[9px] tracking-[0.35em] uppercase font-mono text-[#D4AF37]">
            Scroll to Unveil
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <ArrowDown size={14} className="text-[#D4AF37]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
