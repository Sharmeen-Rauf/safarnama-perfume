"use client";

import { motion } from "framer-motion";

export interface Chapter {
  id: string;
  number: string;
  title: string;
}

export const CHAPTERS: Chapter[] = [
  { id: "ch-memory", number: "01", title: "THE MEMORY" },
  { id: "ch-place", number: "02", title: "THE PLACE" },
  { id: "ch-note", number: "03", title: "THE FIRST NOTE" },
  { id: "ch-person", number: "04", title: "THE PERSON" },
  { id: "ch-stays", number: "05", title: "THE MEMORY THAT STAYS" },
  { id: "ch-collection", number: "06", title: "THE COLLECTION" },
  { id: "ch-scent", number: "07", title: "YOUR SCENT" },
];

interface ChapterIndicatorProps {
  activeChapterIndex: number;
}

export default function ChapterIndicator({
  activeChapterIndex,
}: ChapterIndicatorProps) {
  const currentChapter = CHAPTERS[activeChapterIndex] || CHAPTERS[0];

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <aside className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-start space-y-4 pointer-events-auto">
      {/* Current Chapter Badge */}
      <div className="flex items-center gap-3 text-xs tracking-[0.25em] font-mono text-[#D4AF37] mb-2">
        <span className="font-bold">{currentChapter.number}</span>
        <span className="text-zinc-600">/</span>
        <span className="text-zinc-500">07</span>
        <span className="text-[10px] uppercase text-[#F4F1EA] tracking-widest ml-2 border-l border-[#D4AF37]/30 pl-3">
          {currentChapter.title}
        </span>
      </div>

      {/* Vertical Chapter Nodes */}
      <div className="flex flex-col space-y-3 border-l border-white/10 pl-3">
        {CHAPTERS.map((ch, idx) => {
          const isActive = activeChapterIndex === idx;

          return (
            <button
              key={ch.id}
              onClick={() => scrollToChapter(ch.id)}
              className="group flex items-center gap-3 text-left transition-all duration-300"
              title={ch.title}
            >
              <div
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-[#D4AF37] scale-150 shadow-[0_0_10px_#D4AF37]"
                    : "bg-zinc-600 group-hover:bg-zinc-300"
                }`}
              />
              <span
                className={`text-[9px] tracking-widest font-mono uppercase transition-colors ${
                  isActive
                    ? "text-[#D4AF37] font-semibold"
                    : "text-zinc-500 group-hover:text-zinc-300"
                }`}
              >
                {ch.number}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
