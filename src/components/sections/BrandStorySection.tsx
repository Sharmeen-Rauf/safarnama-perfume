"use client";

import { motion } from "framer-motion";
import { useCursorStore } from "@/store/useCursorStore";

export default function BrandStorySection() {
  const { setCursor, resetCursor } = useCursorStore();

  const words = [
    { text: "SCENT.", highlight: false },
    { text: "MEMORY.", highlight: true },
    { text: "IDENTITY.", highlight: false },
  ];

  return (
    <section className="relative w-full py-32 bg-[#070709] border-t border-white/5 overflow-hidden">
      {/* Background Subtle Desert Mesh Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 text-center space-y-16 relative z-10">
        {/* Large Editorial Headline */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-[#F4F1EA]">
          {words.map((item, idx) => (
            <motion.span
              key={item.text}
              initial={{ opacity: 0, filter: "blur(12px)", y: 30 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className={item.highlight ? "gold-gradient-text italic font-normal" : "font-bold"}
            >
              {item.text}
            </motion.span>
          ))}
        </div>

        {/* Narrative Paragraph */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-2xl mx-auto space-y-6 text-zinc-300"
        >
          <p className="text-xl md:text-2xl font-serif leading-relaxed text-[#F4F1EA]">
            "Fragrance is not simply what you wear.
            <span className="block text-[#D4AF37] italic mt-1">
              It is what people remember long after you have gone."
            </span>
          </p>

          <p className="text-sm font-light leading-relaxed text-zinc-400">
            Inspired by the quiet majesty of Sarfaranga—where winds carve raw sand dunes under cosmic night skies—we craft scents that evoke deep emotion, luxury, and timeless identity.
          </p>

          <div className="pt-4">
            <a
              href="/story"
              className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-[#D4AF37] hover:text-[#F4F1EA] transition-colors border-b border-[#D4AF37] pb-1"
              onMouseEnter={() => setCursor("explore", "READ")}
              onMouseLeave={resetCursor}
            >
              Discover Our Heritage →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
