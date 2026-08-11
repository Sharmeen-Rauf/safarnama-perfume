"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ShoppingBag, Sparkles } from "lucide-react";
import PerfumeCanvas from "@/components/3d/PerfumeCanvas";
import ChapterIndicator, { CHAPTERS } from "@/components/ui/ChapterIndicator";
import { PRODUCTS, Product } from "@/data/products";
import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { useCursorStore } from "@/store/useCursorStore";

export default function CinematicStoryEngine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);

  const { addToCart } = useCartStore();
  const { setCartOpen } = useUIStore();
  const { setCursor, resetCursor } = useCursorStore();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Track active chapter based on scroll position (0 to 1 split into 7 chunks)
  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      const idx = Math.min(
        CHAPTERS.length - 1,
        Math.floor(latest * CHAPTERS.length)
      );
      setActiveChapterIndex(idx);
    });
  }, [scrollYProgress]);

  // Dynamic 3D bottle cap translation & rotation driven by scroll
  const capOffset = useTransform(scrollYProgress, [0.28, 0.42], [0, 1.4]);
  const capRotation = useTransform(scrollYProgress, [0.28, 0.42], [0, Math.PI * 2]);
  const bottleScale = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.8, 1], [0.85, 1.15, 1, 1.1, 1]);

  const [capOffsetVal, setCapOffsetVal] = useState(0);
  const [capRotationVal, setCapRotationVal] = useState(0);

  useEffect(() => {
    const unsub1 = capOffset.on("change", (v) => setCapOffsetVal(v));
    const unsub2 = capRotation.on("change", (v) => setCapRotationVal(v));
    return () => {
      unsub1();
      unsub2();
    };
  }, [capOffset, capRotation]);

  const handleAddToCart = (product: Product) => {
    addToCart(product, product.sizes[0], 1);
    setCartOpen(true);
  };

  return (
    <div ref={containerRef} className="relative w-full bg-[#070709] text-[#F4F1EA]">
      {/* Dynamic Desktop Side Chapter Navigation Bar */}
      <ChapterIndicator activeChapterIndex={activeChapterIndex} />

      {/* Sticky 3D WebGL Background Canvas */}
      <div className="sticky top-0 w-full h-screen overflow-hidden pointer-events-none z-0">
        <motion.div className="w-full h-full" style={{ scale: bottleScale }}>
          <PerfumeCanvas
            liquidColor={selectedProduct.liquidColor}
            labelName={selectedProduct.name}
            capOffset={capOffsetVal}
            capRotation={capRotationVal}
            floatSpeed={1.5}
            rotationSpeed={0.15}
            cameraPosition={[0, 0, 4.5]}
          />
        </motion.div>

        {/* Atmospheric Desert Night Mist Overlay */}
        <div className="absolute inset-0 bg-radial from-transparent via-[#070709]/60 to-[#070709]" />
      </div>

      {/* CHAPTER 01 — THE MEMORY */}
      <section
        id="ch-memory"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 -mt-[100vh]"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ margin: "-20%" }}
          transition={{ duration: 1.2 }}
          className="max-w-3xl space-y-8"
        >
          <span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-mono">
            01 — THE MEMORY
          </span>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif tracking-tight leading-tight">
            Some memories don't have a face.
            <span className="block text-[#D4AF37] italic font-normal mt-3">
              They have a scent.
            </span>
          </h1>

          <p className="text-sm font-light text-zinc-400 max-w-md mx-auto leading-relaxed">
            Before a fragrance becomes a scent... it becomes a moment in time.
          </p>
        </motion.div>
      </section>

      {/* CHAPTER 02 — THE PLACE */}
      <section
        id="ch-place"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 py-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-20%" }}
          transition={{ duration: 1 }}
          className="max-w-4xl space-y-8 glass-panel p-8 md:p-14 border border-[#D4AF37]/30"
        >
          <span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-mono">
            02 — THE PLACE
          </span>

          <h2 className="text-3xl md:text-5xl font-serif text-[#F4F1EA]">
            Every Scent Begins Somewhere.
          </h2>

          <p className="text-base text-zinc-300 font-light max-w-2xl mx-auto leading-relaxed">
            High in the cold desert of Sarfaranga—where mountain winds swirl over pure white dunes under warm evening sunlight—our perfumers gather raw botanicals, wild saffron, and 25-year aged Cambodian oud.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left pt-4 text-xs font-mono border-t border-white/10">
            <div>
              <span className="text-[#D4AF37] block">ORIGIN</span>
              <span className="text-zinc-400">Sarfaranga Desert</span>
            </div>
            <div>
              <span className="text-[#D4AF37] block">ALTITUDE</span>
              <span className="text-zinc-400">2,500m High Dunes</span>
            </div>
            <div>
              <span className="text-[#D4AF37] block">BOTANICALS</span>
              <span className="text-zinc-400">Pure Oud & Amber</span>
            </div>
            <div>
              <span className="text-[#D4AF37] block">HARVEST</span>
              <span className="text-zinc-400">Hand Distilled</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CHAPTER 03 — THE FIRST NOTE */}
      <section
        id="ch-note"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 py-24"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ margin: "-20%" }}
          transition={{ duration: 1 }}
          className="max-w-3xl space-y-8"
        >
          <span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-mono">
            03 — THE FIRST NOTE
          </span>

          <h2 className="text-4xl md:text-6xl font-serif text-[#F4F1EA]">
            Every Story Begins with an Introduction.
          </h2>

          <p className="text-lg text-zinc-300 italic font-serif">
            "First, you notice it... Then, you begin to understand it... And eventually, it becomes yours."
          </p>

          {/* Staggered Note Accords Timeline */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 text-left">
            <div className="p-4 bg-[#121218] border border-[#D4AF37]/40 space-y-2">
              <span className="text-[10px] text-[#D4AF37] uppercase font-mono">TOP ACCORD</span>
              <h4 className="font-serif text-lg text-[#F4F1EA]">Sicilian Bergamot</h4>
              <p className="text-xs text-zinc-400 font-light">Sparkling citrus opening burst.</p>
            </div>
            <div className="p-4 bg-[#121218] border border-white/10 space-y-2">
              <span className="text-[10px] text-[#D4AF37] uppercase font-mono">HEART ACCORD</span>
              <h4 className="font-serif text-lg text-[#F4F1EA]">Taif Rose Absolute</h4>
              <p className="text-xs text-zinc-400 font-light">Velvet floral heart intensity.</p>
            </div>
            <div className="p-4 bg-[#121218] border border-white/10 space-y-2">
              <span className="text-[10px] text-[#D4AF37] uppercase font-mono">BASE ACCORD</span>
              <h4 className="font-serif text-lg text-[#F4F1EA]">Cambodian Oud</h4>
              <p className="text-xs text-zinc-400 font-light">Deep smoky obsidian trail.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CHAPTER 04 — THE PERSON */}
      <section
        id="ch-person"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-24"
      >
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text (6 cols) */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-mono block">
              04 — THE PERSON
            </span>

            <h2 className="text-4xl md:text-6xl font-serif text-[#F4F1EA] leading-tight">
              You wear it for the person you become.
            </h2>

            <p className="text-base text-zinc-300 font-light leading-relaxed">
              You don't wear a fragrance for everyone. You wear it for the moments when you step into the world—unflinching, quiet, unforgettable.
            </p>

            <div className="flex flex-wrap gap-4 text-xs font-mono uppercase tracking-widest text-[#D4AF37] pt-2">
              <span className="px-3 py-1.5 bg-white/5 border border-[#D4AF37]/30">CONFIDENT</span>
              <span className="px-3 py-1.5 bg-white/5 border border-[#D4AF37]/30">QUIET</span>
              <span className="px-3 py-1.5 bg-white/5 border border-[#D4AF37]/30">UNFORGETTABLE</span>
              <span className="px-3 py-1.5 bg-white/5 border border-[#D4AF37]/30">FREE</span>
            </div>
          </div>

          {/* Real Life Human Connection Editorial Imagery (6 cols) */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative h-64 md:h-80 rounded overflow-hidden border border-white/10 group">
              <Image
                src="/home/619749999_18092777695792181_4278936046045749238_n.jpg"
                alt="Human Memory Moment"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>

            <div className="relative h-64 md:h-80 rounded overflow-hidden border border-white/10 group mt-8">
              <Image
                src="/home/shaheen.jpeg"
                alt="Sarfaranga Craftsmanship"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 05 — THE MEMORY THAT STAYS */}
      <section
        id="ch-stays"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 py-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-20%" }}
          transition={{ duration: 1 }}
          className="max-w-3xl space-y-8"
        >
          <span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-mono">
            05 — THE MEMORY THAT STAYS
          </span>

          <h2 className="text-4xl md:text-7xl font-serif text-[#F4F1EA] leading-tight">
            Years later...
          </h2>

          <p className="text-2xl md:text-3xl font-serif italic text-[#D4AF37] max-w-xl mx-auto leading-relaxed">
            Someone catches the scent. And suddenly... they remember you.
          </p>

          <p className="text-sm font-light text-zinc-400 max-w-md mx-auto leading-relaxed">
            That is the quiet power of fragrance. It leaves before you do... but sometimes, it stays long after.
          </p>
        </motion.div>
      </section>

      {/* CHAPTER 06 — THE COLLECTION */}
      <section
        id="ch-collection"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-24"
      >
        <div className="max-w-7xl w-full space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-mono block">
              06 — THE COLLECTION
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-[#F4F1EA]">
              Every Story Deserves Its Own Scent
            </h2>
          </div>

          {/* Interactive Products Display with Real Photos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.slice(0, 4).map((prod) => (
              <div
                key={prod.id}
                onClick={() => setSelectedProduct(prod)}
                onMouseEnter={() => {
                  setSelectedProduct(prod);
                  setCursor("hover");
                }}
                onMouseLeave={resetCursor}
                className={`p-6 bg-[#0F0F13] border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  selectedProduct.id === prod.id
                    ? "border-[#D4AF37] gold-border-glow"
                    : "border-white/10 hover:border-white/30"
                }`}
              >
                <div className="space-y-4">
                  <div className="relative w-full h-48 rounded overflow-hidden bg-black/40">
                    <Image
                      src={prod.images[0]}
                      alt={prod.name}
                      fill
                      className="object-cover object-center"
                    />
                  </div>

                  <div>
                    <span className="text-[10px] text-[#D4AF37] font-mono tracking-widest uppercase block">
                      {prod.category} • {prod.gender}
                    </span>
                    <h3 className="font-serif text-2xl text-[#F4F1EA] mt-1">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-zinc-400 font-light mt-1 line-clamp-2">
                      {prod.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-6">
                  <span className="font-serif text-lg text-[#D4AF37]">
                    Rs. {prod.price.toLocaleString()}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(prod);
                    }}
                    className="p-2.5 bg-[#D4AF37] text-[#070709] hover:bg-[#F4F1EA] transition-colors"
                    title="Add to Cart"
                  >
                    <ShoppingBag size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 07 — YOUR SCENT */}
      <section
        id="ch-scent"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 py-24"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ margin: "-20%" }}
          transition={{ duration: 1 }}
          className="max-w-3xl space-y-8"
        >
          <span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-mono">
            07 — YOUR SCENT
          </span>

          <h2 className="text-4xl md:text-7xl font-serif text-[#F4F1EA] leading-tight">
            Find the Scent They'll Remember.
          </h2>

          <p className="text-lg text-zinc-300 font-light max-w-xl mx-auto leading-relaxed">
            Every person leaves something behind. Some leave a memory. Some leave a feeling. And some... leave a scent.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-4">
            <Link
              href="/shop"
              className="px-9 py-4 bg-[#D4AF37] text-[#070709] font-medium text-xs tracking-[0.25em] uppercase hover:bg-[#F4F1EA] transition-colors"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              Discover Your Signature
            </Link>

            <Link
              href="/story"
              className="px-9 py-4 glass-card border border-white/20 text-[#F4F1EA] hover:text-[#D4AF37] font-medium text-xs tracking-[0.25em] uppercase transition-colors"
              onMouseEnter={() => setCursor("explore", "HERITAGE")}
              onMouseLeave={resetCursor}
            >
              Explore Maison Heritage
            </Link>
          </div>

          <div className="pt-12 text-xs font-mono text-zinc-500 tracking-widest uppercase">
            <span className="text-[#D4AF37]">THE STORY ENDS.</span> THE MEMORY DOESN'T.
          </div>
        </motion.div>
      </section>
    </div>
  );
}
