"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUIStore } from "@/store/useUIStore";

export default function Preloader() {
  const { isLoading, setLoading } = useUIStore();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 5;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [setLoading]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[10000] bg-[#070709] flex flex-col items-center justify-center select-none"
        >
          {/* Ambient Gold Glow */}
          <div className="absolute w-96 h-96 rounded-full bg-[#D4AF37]/10 blur-[120px] pointer-events-none" />

          {/* Logo & Tagline */}
          <div className="relative z-10 text-center space-y-4 px-6">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-5xl font-serif tracking-[0.3em] text-[#F4F1EA]"
            >
              SARFARANGA
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-light"
            >
              Haute Parfumerie • Cold Desert
            </motion.p>
          </div>

          {/* Progress Bar & Percentage */}
          <div className="relative z-10 w-48 md:w-64 mt-12 space-y-3">
            <div className="h-[1px] w-full bg-white/10 relative overflow-hidden">
              <motion.div
                className="h-full bg-[#D4AF37]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] tracking-widest text-zinc-400 font-mono">
              <span>INITIALIZING 3D ENGINE</span>
              <span className="text-[#D4AF37] font-semibold">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
