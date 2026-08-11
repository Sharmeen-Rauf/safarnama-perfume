"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { PRODUCTS } from "@/data/products";

export default function SearchOverlay() {
  const { isSearchOpen, setSearchOpen } = useUIStore();
  const [query, setQuery] = useState("");

  const filteredProducts = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.fragranceFamily.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10000] bg-[#070709]/95 backdrop-blur-xl flex flex-col p-8 md:p-16 overflow-y-auto"
        >
          {/* Header */}
          <div className="flex justify-between items-center max-w-5xl mx-auto w-full">
            <span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-mono">
              Search Vault
            </span>
            <button
              onClick={() => setSearchOpen(false)}
              className="text-zinc-400 hover:text-white p-2"
              aria-label="Close Search"
            >
              <X size={28} />
            </button>
          </div>

          {/* Search Input Box */}
          <div className="max-w-4xl mx-auto w-full my-auto space-y-12 py-12">
            <div className="space-y-4">
              <label className="text-3xl md:text-5xl font-serif text-[#F4F1EA] block">
                What are you looking for?
              </label>

              <div className="relative border-b-2 border-[#D4AF37]/50 focus-within:border-[#D4AF37] transition-colors py-4">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type Naqsh, Oud, Rose, Citrus..."
                  autoFocus
                  className="w-full bg-transparent text-2xl md:text-4xl font-serif text-[#F4F1EA] placeholder-zinc-600 focus:outline-none"
                />
                <Search
                  size={28}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-[#D4AF37]"
                />
              </div>
            </div>

            {/* Quick Keyword Tags */}
            <div className="flex flex-wrap gap-3 items-center text-xs text-zinc-400 font-mono">
              <span className="text-[#D4AF37]">Popular:</span>
              {["Naqsh", "Roohi", "Oud", "Discovery Vault", "Unisex"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-3 py-1.5 glass-card border border-white/10 hover:border-[#D4AF37] text-zinc-300 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Results Grid */}
            {query.trim() !== "" && (
              <div className="space-y-6 pt-6 border-t border-white/10">
                <span className="text-xs uppercase tracking-widest text-zinc-400 font-mono">
                  Matching Creations ({filteredProducts.length})
                </span>

                {filteredProducts.length === 0 ? (
                  <p className="text-zinc-500 font-serif italic text-lg">
                    No olfactory creation matched your query.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="p-4 bg-[#121218] border border-white/10 hover:border-[#D4AF37] flex items-center justify-between transition-colors group"
                      >
                        <div>
                          <h4 className="font-serif text-xl text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors">
                            {product.name}
                          </h4>
                          <span className="text-xs text-zinc-400 font-light">
                            {product.category} • Rs. {product.price.toLocaleString()}
                          </span>
                        </div>
                        <ArrowRight size={18} className="text-zinc-500 group-hover:text-[#D4AF37] transition-colors" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
