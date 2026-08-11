"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";

export default function MobileMenu() {
  const { isMobileMenuOpen, setMobileMenuOpen } = useUIStore();

  const links = [
    { label: "Home", href: "/" },
    { label: "Full Collection", href: "/shop" },
    { label: "For Him", href: "/shop?gender=Him" },
    { label: "For Her", href: "/shop?gender=Her" },
    { label: "Unisex Scents", href: "/shop?gender=Unisex" },
    { label: "Tester Discovery Set", href: "/product/tester-discovery-set" },
    { label: "Our Story", href: "/story" },
  ];

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: "-100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[99] bg-[#070709] flex flex-col justify-between p-8 md:hidden"
        >
          {/* Header */}
          <div className="flex justify-between items-center border-b border-white/10 pb-6">
            <span className="font-serif tracking-widest text-[#D4AF37] text-lg">
              SARFARANGA
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-zinc-400 hover:text-white p-2"
            >
              <X size={24} />
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col space-y-6 my-auto">
            {links.map((link, idx) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + idx * 0.05 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl tracking-widest text-[#F4F1EA] hover:text-[#D4AF37] transition-colors block"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Footer info */}
          <div className="border-t border-white/10 pt-6 text-xs text-zinc-500 space-y-2">
            <p className="tracking-widest uppercase text-[#D4AF37]">
              Haute Parfumerie • Cold Desert
            </p>
            <p>Customer Support: care@sarfaranga.pk</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
