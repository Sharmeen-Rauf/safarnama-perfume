"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { useCartStore } from "@/store/useCartStore";

export default function CartDrawer() {
  const { isCartOpen, setCartOpen } = useUIStore();
  const { cart, removeFromCart, updateQuantity, getSubtotal, clearCart } = useCartStore();

  const subtotal = getSubtotal();
  const shippingThreshold = 10000;
  const isFreeShipping = subtotal >= shippingThreshold;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[999]"
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[480px] bg-[#0A0A0E] border-l border-white/10 z-[1000] flex flex-col justify-between p-6 md:p-8 shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-[#D4AF37]" />
                <h2 className="font-serif text-2xl text-[#F4F1EA]">
                  Your Collection
                </h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="text-zinc-400 hover:text-white p-2"
                aria-label="Close Cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Free Shipping Bar */}
            <div className="my-4 p-3 bg-white/5 border border-white/10 rounded text-[11px] font-mono text-center">
              {isFreeShipping ? (
                <span className="text-[#D4AF37]">
                  ✦ You unlocked Complimentary Express Delivery!
                </span>
              ) : (
                <span className="text-zinc-400">
                  Add <span className="text-[#D4AF37]">Rs. {(shippingThreshold - subtotal).toLocaleString()}</span> more for Complimentary Delivery.
                </span>
              )}
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto space-y-4 my-2 pr-1">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <span className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-zinc-500">
                    <ShoppingBag size={28} />
                  </span>
                  <p className="font-serif text-lg text-zinc-400">
                    Your collection is currently empty.
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="px-6 py-3 bg-[#D4AF37] text-[#070709] text-xs font-semibold uppercase tracking-widest"
                  >
                    Explore Perfumes
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize}`}
                    className="p-4 bg-[#121218] border border-white/10 flex items-center justify-between gap-4"
                  >
                    {/* Item Info */}
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif text-lg text-[#F4F1EA]">
                          {item.product.name}
                        </h4>
                        <span className="text-xs text-[#D4AF37] font-serif">
                          Rs. {(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      </div>

                      <span className="text-[10px] text-zinc-500 uppercase font-mono block">
                        Size: {item.selectedSize} • {item.product.category}
                      </span>

                      {/* Quantity Stepper */}
                      <div className="flex items-center gap-3 pt-2">
                        <div className="flex items-center border border-white/20 bg-black/40">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedSize,
                                item.quantity - 1
                              )
                            }
                            className="p-1.5 text-zinc-400 hover:text-white"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-3 text-xs font-mono text-[#F4F1EA]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedSize,
                                item.quantity + 1
                              )
                            }
                            className="p-1.5 text-zinc-400 hover:text-white"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button
                          onClick={() =>
                            removeFromCart(item.product.id, item.selectedSize)
                          }
                          className="text-zinc-500 hover:text-rose-400 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Checkout Summary */}
            {cart.length > 0 && (
              <div className="border-t border-white/10 pt-6 space-y-4">
                <div className="flex justify-between items-center text-sm font-serif">
                  <span className="text-zinc-400">Subtotal</span>
                  <span className="text-xl text-[#D4AF37]">
                    Rs. {subtotal.toLocaleString()}
                  </span>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => {
                      alert("Checkout simulation initiated. Safe luxury ordering!");
                      clearCart();
                      setCartOpen(false);
                    }}
                    className="w-full py-4 bg-[#D4AF37] text-[#070709] font-medium text-xs tracking-[0.25em] uppercase flex items-center justify-center gap-2 hover:bg-[#F4F1EA] transition-colors"
                  >
                    Proceed to Checkout <ArrowRight size={16} />
                  </button>

                  <button
                    onClick={clearCart}
                    className="w-full py-2 text-[10px] text-zinc-500 hover:text-zinc-300 uppercase tracking-widest font-mono"
                  >
                    Clear Collection
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
