"use client";

import { motion } from "framer-motion";
import { Share2 } from "lucide-react";
import { useCursorStore } from "@/store/useCursorStore";

export default function InstagramGallery() {
  const { setCursor, resetCursor } = useCursorStore();

  const galleryItems = [
    {
      id: 1,
      title: "Gold Dunes at Twilight",
      tag: "@sarfaranga.pk",
      gradient: "from-amber-900/60 to-zinc-950",
    },
    {
      id: 2,
      title: "Naqsh Amber Distillation",
      tag: "#HauteParfumerie",
      gradient: "from-yellow-900/60 to-zinc-950",
    },
    {
      id: 3,
      title: "Noorèa Velvet Rose",
      tag: "#ColdDesert",
      gradient: "from-rose-950/60 to-zinc-950",
    },
    {
      id: 4,
      title: "Obsidian Glass Craftsmanship",
      tag: "#OudVault",
      gradient: "from-stone-900/80 to-zinc-950",
    },
  ];

  return (
    <section className="relative w-full py-32 bg-[#070709] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0">
          <div>
            <span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-semibold block mb-2">
              Social Journal
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#F4F1EA]">
              Follow the Scent
            </h2>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-[#D4AF37] hover:text-[#F4F1EA] transition-colors"
            onMouseEnter={() => setCursor("hover")}
            onMouseLeave={resetCursor}
          >
            <Share2 size={16} /> @sarfaranga.pk
          </a>
        </div>

        {/* Editorial Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="relative h-96 bg-[#0F0F13] border border-white/10 overflow-hidden group cursor-pointer"
              onMouseEnter={() => setCursor("explore", "INSTAGRAM")}
              onMouseLeave={resetCursor}
            >
              {/* Abstract Gradient Background representing fragrance atmosphere */}
              <div
                className={`absolute inset-0 bg-gradient-to-b ${item.gradient} opacity-80 group-hover:scale-110 transition-transform duration-700`}
              />

              {/* Decorative Glass Overlay */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500" />

              {/* Editorial Frame Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                <span className="text-[10px] tracking-widest text-[#D4AF37] font-mono">
                  {item.tag}
                </span>

                <div className="space-y-1">
                  <h3 className="font-serif text-xl text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-[10px] text-zinc-400 font-light block">
                    View on Instagram →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
