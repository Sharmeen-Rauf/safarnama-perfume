"use client";

import { use, useState } from "react";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Heart,
  ShieldCheck,
  Truck,
  Sparkles,
  Check,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import PerfumeCanvas from "@/components/3d/PerfumeCanvas";
import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { useCursorStore } from "@/store/useCursorStore";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "50ml");
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const { addToCart, wishlist, toggleWishlist } = useCartStore();
  const { setCartOpen } = useUIStore();
  const { setCursor, resetCursor } = useCursorStore();

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      setCartOpen(true);
    }, 600);
  };

  return (
    <div className="w-full min-h-screen bg-[#070709] pt-28 pb-32 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Interactive 3D Bottle Inspector Canvas (7 cols) */}
        <div className="lg:col-span-7 sticky top-28 h-[550px] md:h-[680px] bg-[#0A0A0E] border border-white/10 relative overflow-hidden flex items-center justify-center">
          {/* Ambient Liquid Glow Radial */}
          <div
            className="absolute inset-0 transition-all duration-500 blur-[120px] pointer-events-none"
            style={{
              background: `radial-gradient(circle at center, ${product.accentGlow} 0%, transparent 70%)`,
            }}
          />

          {/* Interactive 3D Canvas */}
          <PerfumeCanvas
            liquidColor={product.liquidColor}
            labelName={product.name}
            floatSpeed={1.2}
            rotationSpeed={0.12}
            cameraPosition={[0, 0, 4.2]}
          />

          {/* Inspector Tooltip Hint */}
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center text-[10px] tracking-[0.25em] uppercase font-mono text-zinc-400 bg-black/60 backdrop-blur-md px-4 py-2.5 border border-white/10 pointer-events-none">
            <span className="text-[#D4AF37]">✦ Drag / Scroll to inspect 3D Bottle</span>
            <span>{product.fragranceFamily}</span>
          </div>
        </div>

        {/* Right Column: Product Detail & E-Commerce Workflow (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          {/* Header Info */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-mono">
                {product.category} • {product.gender}
              </span>
              <span className="text-xs text-zinc-400 font-mono">
                ★ {product.rating} ({product.reviewsCount} reviews)
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif text-[#F4F1EA]">
              {product.name}
            </h1>
            <p className="text-sm text-[#D4AF37] italic font-serif">
              "{product.tagline}"
            </p>

            <div className="flex items-baseline gap-4 pt-2">
              <span className="text-3xl font-serif text-[#F4F1EA]">
                Rs. {product.price.toLocaleString()}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-zinc-500 line-through font-mono">
                  Rs. {product.compareAtPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-zinc-300 font-light leading-relaxed">
            {product.description}
          </p>

          {/* Fragrance Accord Timeline */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h3 className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] font-mono">
              Olfactory Pyramid
            </h3>

            <div className="space-y-3">
              <div className="p-3 bg-[#121218] border border-white/10 flex items-center justify-between text-xs">
                <span className="text-zinc-500 font-mono">TOP NOTES</span>
                <span className="text-[#F4F1EA]">{product.notes.top.join(" • ")}</span>
              </div>
              <div className="p-3 bg-[#121218] border border-white/10 flex items-center justify-between text-xs">
                <span className="text-zinc-500 font-mono">HEART NOTES</span>
                <span className="text-[#F4F1EA]">{product.notes.heart.join(" • ")}</span>
              </div>
              <div className="p-3 bg-[#121218] border border-white/10 flex items-center justify-between text-xs">
                <span className="text-zinc-500 font-mono">BASE NOTES</span>
                <span className="text-[#F4F1EA]">{product.notes.base.join(" • ")}</span>
              </div>
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-3">
            <span className="text-xs tracking-widest uppercase text-zinc-400 font-mono block">
              Bottle Size:
            </span>
            <div className="flex gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-6 py-3 text-xs font-mono tracking-wider transition-colors border ${
                    selectedSize === size
                      ? "bg-[#D4AF37] text-[#070709] border-[#D4AF37] font-bold"
                      : "bg-white/5 text-zinc-300 border-white/10 hover:border-white/30"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Add To Cart CTA */}
          <div className="flex items-center gap-4 pt-4">
            {/* Quantity Stepper */}
            <div className="flex items-center border border-white/20 bg-[#0F0F13]">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-3 text-zinc-400 hover:text-white"
              >
                -
              </button>
              <span className="px-4 text-xs font-mono text-[#F4F1EA]">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-3 text-zinc-400 hover:text-white"
              >
                +
              </button>
            </div>

            {/* Add to Cart Button */}
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={handleAddToCart}
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
              className={`flex-1 py-4 font-medium text-xs tracking-[0.25em] uppercase flex items-center justify-center gap-2 transition-all duration-300 ${
                isAdded
                  ? "bg-emerald-600 text-white"
                  : "bg-[#D4AF37] text-[#070709] hover:bg-[#F4F1EA]"
              }`}
            >
              {isAdded ? (
                <>
                  <Check size={16} /> Added to Collection
                </>
              ) : (
                <>
                  <ShoppingBag size={16} /> Add to Collection
                </>
              )}
            </motion.button>

            {/* Wishlist Toggle */}
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`p-4 glass-card border transition-colors ${
                isWishlisted
                  ? "border-rose-500 text-rose-500"
                  : "border-white/20 text-zinc-400 hover:text-white"
              }`}
              aria-label="Toggle Wishlist"
            >
              <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Value Props & Guarantees */}
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10 text-xs text-zinc-400 font-mono">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-[#D4AF37]" />
              <span>100% Authentic Extrait</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck size={16} className="text-[#D4AF37]" />
              <span>Complimentary Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-[#D4AF37]" />
              <span>2ml Sample Included</span>
            </div>
            <div className="flex items-center gap-2">
              <Check size={16} className="text-[#D4AF37]" />
              <span>Velvet Gift Box Packaging</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
