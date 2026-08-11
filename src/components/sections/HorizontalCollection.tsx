"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { PRODUCTS, Product } from "@/data/products";
import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { useCursorStore } from "@/store/useCursorStore";

export default function HorizontalCollection() {
  const targetRef = useRef<HTMLDivElement>(null);
  const items = PRODUCTS.slice(0, 4);

  const { addToCart } = useCartStore();
  const { setCartOpen } = useUIStore();
  const { setCursor, resetCursor } = useCursorStore();

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);

  const handleQuickAdd = (product: Product) => {
    addToCart(product, product.sizes[0], 1);
    setCartOpen(true);
  };

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-[#070709]">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden py-12">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-6 w-full mb-8">
          <span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-semibold block mb-2">
            Horizontal Runway
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#F4F1EA]">
            Find Your Signature
          </h2>
        </div>

        {/* Horizontal Motion Track */}
        <motion.div style={{ x }} className="flex gap-8 px-6 md:px-24">
          {items.map((product, idx) => (
            <div
              key={product.id}
              className="w-[85vw] sm:w-[500px] md:w-[600px] h-[520px] shrink-0 bg-[#0F0F13] border border-white/10 p-8 md:p-12 flex flex-col justify-between relative group hover:border-[#D4AF37]/40 transition-colors"
              onMouseEnter={() => setCursor("view", "VIEW")}
              onMouseLeave={resetCursor}
            >
              {/* Serial Index Header */}
              <div className="flex justify-between items-start">
                <span className="font-serif text-5xl md:text-6xl text-white/10 font-bold group-hover:text-[#D4AF37]/30 transition-colors">
                  0{idx + 1}
                </span>
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] font-mono border border-[#D4AF37]/30 px-3 py-1">
                  {product.gender}
                </span>
              </div>

              {/* Product Info */}
              <div className="space-y-4 my-auto">
                <h3 className="text-4xl md:text-5xl font-serif text-[#F4F1EA]">
                  {product.name}
                </h3>
                <p className="text-sm text-zinc-400 font-light leading-relaxed max-w-md">
                  {product.description}
                </p>

                {/* Notes Summary */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {product.notes.top.map((note) => (
                    <span
                      key={note}
                      className="text-[10px] tracking-wider uppercase text-zinc-400 bg-white/5 px-2.5 py-1"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Price & CTAs */}
              <div className="flex items-center justify-between border-t border-white/10 pt-6">
                <div>
                  <span className="text-xs text-zinc-500 block uppercase font-mono">
                    Prix Exclusif
                  </span>
                  <span className="font-serif text-2xl text-[#D4AF37]">
                    Rs. {product.price.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleQuickAdd(product)}
                    className="p-3 bg-[#D4AF37] text-[#070709] hover:bg-[#F4F1EA] transition-colors"
                    title="Quick Add to Collection"
                  >
                    <ShoppingBag size={18} />
                  </button>

                  <Link
                    href={`/product/${product.slug}`}
                    className="p-3 glass-card border border-white/20 text-[#F4F1EA] hover:text-[#D4AF37] transition-colors flex items-center gap-2 text-xs font-semibold tracking-widest uppercase"
                  >
                    Details <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
