"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Layers } from "lucide-react";
import { useCursorStore } from "@/store/useCursorStore";

interface NoteNode {
  id: string;
  name: string;
  category: "Top" | "Heart" | "Base";
  description: string;
  origin: string;
  color: string;
  size: number;
}

export default function FragranceNotesExplorer() {
  const { setCursor, resetCursor } = useCursorStore();

  const notes: NoteNode[] = [
    {
      id: "saffron",
      name: "Golden Saffron",
      category: "Top",
      description: "Sun-dried red stigma harvested at dawn in high altitude plains.",
      origin: "Kashmir & Persia",
      color: "#D4AF37",
      size: 48,
    },
    {
      id: "bergamot",
      name: "Sicilian Bergamot",
      category: "Top",
      description: "Cold-pressed citrus offering crisp, sparkling luminosity.",
      origin: "Calabria, Italy",
      color: "#E5C158",
      size: 40,
    },
    {
      id: "rose",
      name: "Damask Rose",
      category: "Heart",
      description: "Intensely aromatic velvet petals distilled into absolute oil.",
      origin: "Taif & Grasse",
      color: "#E59898",
      size: 52,
    },
    {
      id: "incense",
      name: "Smoky Incense",
      category: "Heart",
      description: "Resinous tree tears releasing meditative balsamic smoke.",
      origin: "Oman",
      color: "#B09070",
      size: 44,
    },
    {
      id: "oud",
      name: "Cambodian Oud",
      category: "Base",
      description: "Precious dark resin aged for 25 years in traditional wood casks.",
      origin: "Southeast Asia",
      color: "#8C5832",
      size: 64,
    },
    {
      id: "amber",
      name: "Liquid Amber",
      category: "Base",
      description: "Golden warm fossilized balsam with sweet vanilla undertones.",
      origin: "Balochistan & Mediterranean",
      color: "#C58B27",
      size: 56,
    },
  ];

  const [activeNote, setActiveNote] = useState<NoteNode>(notes[4]);

  return (
    <section className="relative w-full py-32 bg-[#0B0B0E] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-semibold block">
            Olfactory Architecture
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-[#F4F1EA]">
            The Fragrance Pyramid
          </h2>
          <p className="text-sm text-zinc-400 font-light">
            Tap the orbiting raw ingredient nodes to explore the raw accords that compose Sarfaranga's signature alchemy.
          </p>
        </div>

        {/* Orbit Node Interactive Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Node Orbit Canvas Area (7 cols) */}
          <div className="lg:col-span-7 relative h-[420px] md:h-[500px] bg-[#070709] border border-white/10 flex items-center justify-center p-8 overflow-hidden">
            {/* Concentric Orbit Rings */}
            <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full border border-white/5 animate-spin-slow pointer-events-none" />
            <div className="absolute w-48 h-48 md:w-64 md:h-64 rounded-full border border-[#D4AF37]/10 pointer-events-none" />

            {/* Orbiting Note Buttons */}
            <div className="relative w-full h-full flex items-center justify-center">
              {notes.map((note, index) => {
                const angle = (index / notes.length) * Math.PI * 2;
                const radius = 140; // Orbit radius
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                const isSelected = activeNote.id === note.id;

                return (
                  <motion.button
                    key={note.id}
                    onClick={() => setActiveNote(note)}
                    onMouseEnter={() => setCursor("hover")}
                    onMouseLeave={resetCursor}
                    animate={{
                      scale: isSelected ? 1.25 : 1,
                      boxShadow: isSelected
                        ? `0 0 30px ${note.color}`
                        : "0 0 0px transparent",
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                      backgroundColor: note.color,
                    }}
                    className={`absolute rounded-full flex items-center justify-center font-bold text-[10px] text-[#070709] transition-transform cursor-pointer border-2 ${
                      isSelected ? "border-white" : "border-transparent opacity-80 hover:opacity-100"
                    }`}
                  >
                    <span className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center font-serif">
                      {note.category[0]}
                    </span>
                  </motion.button>
                );
              })}

              {/* Center Glow */}
              <div
                className="w-24 h-24 rounded-full blur-xl transition-all duration-500"
                style={{ backgroundColor: activeNote.color }}
              />
            </div>
          </div>

          {/* Node Detail Card (5 cols) */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNote.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="glass-panel p-8 md:p-10 space-y-6 border border-[#D4AF37]/30"
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] tracking-[0.3em] uppercase font-mono">
                    {activeNote.category} Note Accord
                  </span>
                  <Sparkles size={18} className="text-[#D4AF37]" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-3xl md:text-4xl font-serif text-[#F4F1EA]">
                    {activeNote.name}
                  </h3>
                  <p className="text-xs text-[#D4AF37] tracking-wider uppercase font-mono">
                    Origin: {activeNote.origin}
                  </p>
                </div>

                <p className="text-sm text-zinc-300 font-light leading-relaxed">
                  {activeNote.description}
                </p>

                <div className="border-t border-white/10 pt-4 flex items-center justify-between text-xs text-zinc-400 font-mono">
                  <span className="flex items-center gap-2">
                    <Layers size={14} className="text-[#D4AF37]" /> Artisanal Extrait
                  </span>
                  <span>Pure Organic Distillate</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
