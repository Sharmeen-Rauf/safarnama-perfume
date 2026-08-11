"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function StoryPage() {
  return (
    <div className="w-full min-h-screen bg-[#070709] pt-32 pb-32 px-6">
      <div className="max-w-4xl mx-auto space-y-24">
        {/* Title */}
        <div className="text-center space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-mono block"
          >
            Maison Heritage
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-7xl font-serif text-[#F4F1EA] leading-tight"
          >
            Born from the idea that fragrance should be remembered.
          </motion.h1>
        </div>

        {/* Chapter 1: The Cold Desert Inspiration */}
        <div className="space-y-6 border-l-2 border-[#D4AF37] pl-8 py-2">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-mono">
            Chapter I • The Sarfaranga Winds
          </span>
          <h2 className="text-3xl font-serif text-[#F4F1EA]">
            Where Cold Sand Dunes Touch the Cosmic Sky
          </h2>
          <p className="text-zinc-300 font-light leading-relaxed text-base">
            High in the cold desert of Sarfaranga, winds whisper over pristine white sand dunes beneath brilliant starry skies. Sarfaranga was founded to translate this ethereal desert solitude into haute parfumerie. Not loud. Not ordinary. Just unforgettable.
          </p>
        </div>

        {/* Chapter 2: Raw Ingredients & Artisanal Alchemy */}
        <div className="space-y-6 border-l-2 border-white/20 pl-8 py-2">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-mono">
            Chapter II • The Ingredients
          </span>
          <h2 className="text-3xl font-serif text-[#F4F1EA]">
            Rare Cambodian Oud & Hand-Harvested Saffron
          </h2>
          <p className="text-zinc-300 font-light leading-relaxed text-base">
            Every bottle contains pure concentrated Extrait de Parfum. We source sun-ripened Sicilian citrus, wild Taif rose, Oman frankincense, and 25-year aged Cambodian oud. Hand-poured in limited batches, every scent matures in darkness for months before bottle filling.
          </p>
        </div>

        {/* Chapter 3: Heavy Glass & Obsidian Vaults */}
        <div className="space-y-6 border-l-2 border-white/20 pl-8 py-2">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-mono">
            Chapter III • The Vessel
          </span>
          <h2 className="text-3xl font-serif text-[#F4F1EA]">
            Faceted Glass & Embossed Gold Seals
          </h2>
          <p className="text-zinc-300 font-light leading-relaxed text-base">
            Our glass vessels are engineered with heavy crystal bases, gold-embossed metallic seals, and faceted crystal caps designed to protect the fragile liquid notes from light degradation.
          </p>
        </div>

        {/* Call to Action */}
        <div className="text-center pt-12 space-y-6">
          <p className="text-2xl font-serif italic text-[#D4AF37]">
            "Experience scent as a living language."
          </p>
          <div>
            <Link
              href="/shop"
              className="inline-block px-9 py-4 bg-[#D4AF37] text-[#070709] font-medium text-xs tracking-[0.25em] uppercase hover:bg-[#F4F1EA] transition-colors"
            >
              Explore the Collection
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
