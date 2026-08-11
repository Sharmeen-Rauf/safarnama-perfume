"use client";

import Link from "next/link";
import PerfumeCanvas from "@/components/3d/PerfumeCanvas";
import { useCursorStore } from "@/store/useCursorStore";

export default function ScentWorld3D() {
  const { setCursor, resetCursor } = useCursorStore();

  return (
    <section className="relative w-full h-[650px] bg-[#070709] border-t border-white/5 overflow-hidden flex items-center justify-center">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0 opacity-80">
        <PerfumeCanvas
          liquidColor="#D4AF37"
          labelName="ROOHI"
          floatSpeed={2.2}
          rotationSpeed={0.25}
          cameraPosition={[0, 0, 4.0]}
        />
      </div>

      {/* Atmospheric Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-[#070709] pointer-events-none" />

      {/* HTML Headline Overlay */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center space-y-6 pointer-events-auto">
        <span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-semibold block">
          Atmospheric Showroom
        </span>

        <h2 className="text-4xl md:text-6xl font-serif text-[#F4F1EA] tracking-tight">
          Step Into the World of Sarfaranga
        </h2>

        <p className="text-sm md:text-base text-zinc-300 font-light max-w-xl mx-auto leading-relaxed">
          Where raw desert elements meet haute French parfumerie. Discover our full repertoire of Extraits de Parfum, impressions, and discovery vaults.
        </p>

        <div className="pt-4">
          <Link
            href="/shop"
            className="inline-block px-9 py-4 bg-[#D4AF37] text-[#070709] font-medium text-xs tracking-[0.25em] uppercase hover:bg-[#F4F1EA] transition-colors"
            onMouseEnter={() => setCursor("hover")}
            onMouseLeave={resetCursor}
          >
            Enter Full Shop
          </Link>
        </div>
      </div>
    </section>
  );
}
