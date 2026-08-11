"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { PRODUCTS, Product } from "@/data/products";
import PerfumeCanvas from "@/components/3d/PerfumeCanvas";
import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { useCursorStore } from "@/store/useCursorStore";

export default function SignatureCollection() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const [selectedProduct, setSelectedProduct] = useState<Product>(
    featuredProducts[0] || PRODUCTS[0]
  );

  const { addToCart } = useCartStore();
  const { setCartOpen } = useUIStore();
  const { setCursor, resetCursor } = useCursorStore();

  const handleAddToCart = (product: Product) => {
    addToCart(product, product.sizes[0], 1);
    setCartOpen(true);
  };

  return (
    <section className="relative w-full py-32 bg-[#0B0B0E] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
          <div>
            <span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-semibold block mb-2">
              Haute Catalog
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-[#F4F1EA]">
              Signature Collection
            </h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-md font-light">
            Hover each creation to illuminate its olfactory profile and experience liquid craftsmanship in 3D.
          </p>
        </div>

        {/* Showcase Grid: Left Product List + Right 3D Interactive Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Interactive Product Selector Cards (7 cols) */}
          <div className="lg:col-span-6 space-y-4">
            {featuredProducts.map((product) => {
              const isSelected = selectedProduct.id === product.id;

              return (
                <motion.div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  onMouseEnter={() => {
                    setSelectedProduct(product);
                    setCursor("hover");
                  }}
                  onMouseLeave={resetCursor}
                  className={`p-6 rounded-none border transition-all duration-500 cursor-pointer ${
                    isSelected
                      ? "bg-[#14141B] border-[#D4AF37] gold-border-glow"
                      : "bg-[#0F0F13]/60 border-white/10 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] tracking-[0.25em] uppercase text-[#D4AF37] font-mono">
                          {product.category} • {product.gender}
                        </span>
                      </div>
                      <h3 className="text-2xl font-serif text-[#F4F1EA]">
                        {product.name}
                      </h3>
                      <p className="text-xs text-zinc-400 font-light">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="font-serif text-lg text-[#D4AF37] block">
                        Rs. {product.price.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-zinc-500 block">
                        {product.sizes[0]}
                      </span>
                    </div>
                  </div>

                  {/* Expanded Detail Accordion when Selected */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4 }}
                        className="mt-6 pt-6 border-t border-white/10 space-y-4 overflow-hidden"
                      >
                        {/* Notes Preview */}
                        <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                          <div className="p-2 bg-white/5 rounded">
                            <span className="text-zinc-500 block uppercase font-mono mb-1">
                              Top Note
                            </span>
                            <span className="text-[#F4F1EA]">
                              {product.notes.top[0]}
                            </span>
                          </div>
                          <div className="p-2 bg-white/5 rounded">
                            <span className="text-zinc-500 block uppercase font-mono mb-1">
                              Heart Note
                            </span>
                            <span className="text-[#F4F1EA]">
                              {product.notes.heart[0]}
                            </span>
                          </div>
                          <div className="p-2 bg-white/5 rounded">
                            <span className="text-zinc-500 block uppercase font-mono mb-1">
                              Base Note
                            </span>
                            <span className="text-[#F4F1EA]">
                              {product.notes.base[0]}
                            </span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-4 pt-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddToCart(product);
                            }}
                            className="flex-1 py-3 bg-[#D4AF37] text-[#070709] font-medium text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2 hover:bg-[#F4F1EA] transition-colors"
                          >
                            <ShoppingBag size={14} />
                            Add to Collection
                          </button>

                          <Link
                            href={`/product/${product.slug}`}
                            className="p-3 glass-card border border-white/20 text-[#F4F1EA] hover:text-[#D4AF37] transition-colors"
                            title="Inspect 3D Bottle & Notes"
                          >
                            <ArrowRight size={16} />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Dynamic 3D Perfume Canvas (6 cols) */}
          <div className="lg:col-span-6 h-[500px] md:h-[600px] relative rounded-none overflow-hidden bg-[#070709] border border-white/10 flex items-center justify-center">
            {/* Dynamic Background Radial Light Glow */}
            <div
              className="absolute inset-0 transition-all duration-700 blur-[100px] pointer-events-none"
              style={{
                background: `radial-gradient(circle at center, ${selectedProduct.accentGlow} 0%, transparent 70%)`,
              }}
            />

            {/* 3D Canvas */}
            <PerfumeCanvas
              key={selectedProduct.id}
              liquidColor={selectedProduct.liquidColor}
              labelName={selectedProduct.name}
              floatSpeed={1.5}
              rotationSpeed={0.2}
              cameraPosition={[0, 0, 4.5]}
            />

            {/* Overlay Badge */}
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center text-[10px] tracking-[0.25em] uppercase font-mono text-zinc-400 bg-black/40 backdrop-blur-md p-3 border border-white/10 pointer-events-none">
              <span>{selectedProduct.fragranceFamily}</span>
              <span className="text-[#D4AF37]">R3F WebGL 3D</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
