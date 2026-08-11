"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, Share2, Globe } from "lucide-react";
import { useCursorStore } from "@/store/useCursorStore";

export default function Footer() {
  const { setCursor, resetCursor } = useCursorStore();

  return (
    <footer className="w-full bg-[#050507] text-[#F4F1EA] border-t border-white/10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand Info (4 cols) */}
          <div className="md:col-span-4 space-y-6">
            <Link
              href="/"
              className="flex items-center gap-3 group"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              <div className="relative w-9 h-9 overflow-hidden rounded-full border border-[#D4AF37]/30">
                <Image
                  src="/home/logo.png"
                  alt="Sarfaranga Logo"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div>
                <span className="font-serif text-2xl tracking-[0.2em] text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors font-semibold block leading-none">
                  SARFARANGA
                </span>
                <span className="text-[8px] tracking-[0.4em] uppercase text-[#D4AF37] block font-light mt-0.5">
                  Haute Parfumerie • Cold Desert
                </span>
              </div>
            </Link>

            <p className="text-xs text-zinc-400 font-light leading-relaxed max-w-sm">
              Artisanal fragrance creations inspired by the vast majesty of Sarfaranga Cold Desert. Crafted with pure oud, rare amber, and intoxicating botanicals.
            </p>

            <div className="flex items-center space-x-4 text-zinc-400">
              <a
                href="https://instagram.com"
                className="hover:text-[#D4AF37] transition-colors p-2 glass-card rounded"
                aria-label="Share"
              >
                <Share2 size={16} />
              </a>
              <a
                href="https://sarfaranga.pk"
                className="hover:text-[#D4AF37] transition-colors p-2 glass-card rounded"
                aria-label="Official Website"
              >
                <Globe size={16} />
              </a>
              <a
                href="mailto:care@sarfaranga.pk"
                className="hover:text-[#D4AF37] transition-colors p-2 glass-card rounded"
                aria-label="Email Us"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links (4 cols) */}
          <div className="md:col-span-4 grid grid-cols-2 gap-8 text-xs tracking-wider uppercase font-medium">
            <div className="space-y-4">
              <span className="text-[#D4AF37] text-[10px] font-mono tracking-[0.3em] block">
                Collection
              </span>
              <ul className="space-y-3 text-zinc-400 font-normal">
                <li>
                  <Link href="/shop" className="hover:text-white transition-colors">
                    All Fragrances
                  </Link>
                </li>
                <li>
                  <Link href="/shop?gender=Him" className="hover:text-white transition-colors">
                    For Him
                  </Link>
                </li>
                <li>
                  <Link href="/shop?gender=Her" className="hover:text-white transition-colors">
                    For Her
                  </Link>
                </li>
                <li>
                  <Link href="/shop?gender=Unisex" className="hover:text-white transition-colors">
                    Unisex Scents
                  </Link>
                </li>
                <li>
                  <Link href="/product/tester-discovery-set" className="hover:text-white transition-colors">
                    Discovery Vault
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <span className="text-[#D4AF37] text-[10px] font-mono tracking-[0.3em] block">
                Maison
              </span>
              <ul className="space-y-3 text-zinc-400 font-normal">
                <li>
                  <Link href="/story" className="hover:text-white transition-colors">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/story#ingredients" className="hover:text-white transition-colors">
                    Ingredients
                  </Link>
                </li>
                <li>
                  <Link href="/story#craftsmanship" className="hover:text-white transition-colors">
                    Craftsmanship
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-white transition-colors">
                    Stockists
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter & Payment Column (4 cols) */}
          <div className="md:col-span-4 space-y-6">
            <span className="text-[#D4AF37] text-[10px] font-mono tracking-[0.3em] block uppercase">
              The Private Gazette
            </span>
            <p className="text-xs text-zinc-400 font-light leading-relaxed">
              Subscribe to receive exclusive access to private reserve harvests and rare batch releases.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center border border-white/20 focus-within:border-[#D4AF37] transition-colors p-1"
            >
              <input
                type="email"
                placeholder="Enter your email address..."
                className="bg-transparent px-3 py-2 text-xs text-[#F4F1EA] placeholder-zinc-500 focus:outline-none w-full font-light"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#D4AF37] text-[#070709] hover:bg-[#F4F1EA] transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRight size={16} />
              </button>
            </form>

            {/* Official Payment Methods Banner */}
            <div className="pt-2">
              <span className="text-[10px] text-zinc-500 font-mono tracking-widest block mb-2 uppercase">
                Secured Payments
              </span>
              <div className="relative w-48 h-8 opacity-80 hover:opacity-100 transition-opacity">
                <Image
                  src="/home/payment.png"
                  alt="Accepted Payment Methods"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-zinc-500 font-mono tracking-widest gap-4">
          <p>© {new Date().getFullYear()} SARFARANGA HAUTE PARFUMERIE. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6">
            <span className="hover:text-zinc-300 cursor-pointer">PRIVACY POLICY</span>
            <span className="hover:text-zinc-300 cursor-pointer">TERMS OF SERVICE</span>
            <span className="hover:text-zinc-[#D4AF37] cursor-pointer">SARFARANGA.PK</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
