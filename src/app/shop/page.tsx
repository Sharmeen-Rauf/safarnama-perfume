"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, ArrowUpRight } from "lucide-react";
import { PRODUCTS, CATEGORIES, GENDERS, Product } from "@/data/products";
import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { useCursorStore } from "@/store/useCursorStore";

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedGender, setSelectedGender] = useState("All");
  const [sortBy, setSortBy] = useState<"featured" | "lowToHigh" | "highToLow" | "rating">("featured");

  const { addToCart, wishlist, toggleWishlist } = useCartStore();
  const { setCartOpen } = useUIStore();
  const { setCursor, resetCursor } = useCursorStore();

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat = selectedCategory === "All" || p.category === selectedCategory;
      const matchGender = selectedGender === "All" || p.gender === selectedGender;
      return matchCat && matchGender;
    }).sort((a, b) => {
      if (sortBy === "lowToHigh") return a.price - b.price;
      if (sortBy === "highToLow") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0; // featured default
    });
  }, [selectedCategory, selectedGender, sortBy]);

  const handleQuickAdd = (product: Product) => {
    addToCart(product, product.sizes[0], 1);
    setCartOpen(true);
  };

  return (
    <div className="w-full min-h-screen bg-[#070709] pt-32 pb-32 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-mono">
            Haute Boutique
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif text-[#F4F1EA]">
            The Complete Collection
          </h1>
          <p className="text-sm text-zinc-400 font-light max-w-lg mx-auto">
            Discover artisanal Extraits de Parfum, impressions, body mists, and discovery vaults crafted with raw cold desert botanicals.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 glass-panel p-6 border border-white/10">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-mono tracking-wider uppercase transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#D4AF37] text-[#070709] font-bold"
                    : "bg-white/5 text-zinc-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gender & Sort Selectors */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="text-zinc-500">Gender:</span>
              <select
                value={selectedGender}
                onChange={(e) => setSelectedGender(e.target.value)}
                className="bg-[#121218] text-[#F4F1EA] border border-white/10 px-3 py-2 focus:outline-none focus:border-[#D4AF37]"
              >
                {GENDERS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-zinc-500">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#121218] text-[#F4F1EA] border border-white/10 px-3 py-2 focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="featured">Featured</option>
                <option value="lowToHigh">Price: Low to High</option>
                <option value="highToLow">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Animated Product Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProducts.map((product) => {
              const isWishlisted = wishlist.includes(product.id);

              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="bg-[#0F0F13] border border-white/10 p-6 flex flex-col justify-between relative group hover:border-[#D4AF37]/50 transition-all duration-300"
                  onMouseEnter={() => setCursor("hover")}
                  onMouseLeave={resetCursor}
                >
                  {/* Top Badges */}
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37] font-mono border border-[#D4AF37]/30 px-2.5 py-1">
                      {product.category}
                    </span>

                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className={`p-2 transition-colors ${
                        isWishlisted ? "text-rose-500" : "text-zinc-500 hover:text-white"
                      }`}
                      aria-label="Wishlist"
                    >
                      <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
                    </button>
                  </div>

                  {/* Bottle Visual Representation Card */}
                  <Link
                    href={`/product/${product.slug}`}
                    className="block my-6 h-48 rounded bg-gradient-to-b from-[#181822] to-[#0A0A0E] relative flex items-center justify-center overflow-hidden"
                  >
                    {/* Glowing Liquid Sphere Placeholder */}
                    <div
                      className="w-24 h-32 rounded-lg opacity-80 blur-sm transform group-hover:scale-110 transition-transform duration-500"
                      style={{ backgroundColor: product.liquidColor }}
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                      <span className="font-serif text-2xl text-[#F4F1EA] tracking-widest">
                        {product.name}
                      </span>
                      <span className="text-[10px] text-[#D4AF37] tracking-widest uppercase mt-1">
                        {product.fragranceFamily}
                      </span>
                    </div>
                  </Link>

                  {/* Info */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-2xl text-[#F4F1EA]">
                        {product.name}
                      </h3>
                      <span className="text-xs text-zinc-400 font-mono">
                        ★ {product.rating} ({product.reviewsCount})
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 font-light line-clamp-2">
                      {product.shortDescription}
                    </p>
                  </div>

                  {/* Pricing & Actions */}
                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <div>
                      {product.compareAtPrice && (
                        <span className="text-[10px] text-zinc-500 line-through block font-mono">
                          Rs. {product.compareAtPrice.toLocaleString()}
                        </span>
                      )}
                      <span className="font-serif text-xl text-[#D4AF37]">
                        Rs. {product.price.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleQuickAdd(product)}
                        className="p-3 bg-[#D4AF37] text-[#070709] hover:bg-[#F4F1EA] transition-colors"
                        title="Add to Collection"
                      >
                        <ShoppingBag size={16} />
                      </button>

                      <Link
                        href={`/product/${product.slug}`}
                        className="p-3 glass-card border border-white/20 text-[#F4F1EA] hover:text-[#D4AF37] transition-colors"
                        title="View Product Details"
                      >
                        <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
