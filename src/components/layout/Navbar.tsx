"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Heart, ShoppingBag, Menu, X, Volume2, VolumeX } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { useCartStore } from "@/store/useCartStore";
import { useCursorStore } from "@/store/useCursorStore";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const { setSearchOpen, setCartOpen, setWishlistOpen, isMobileMenuOpen, setMobileMenuOpen } =
    useUIStore();
  const { getCartCount, wishlist } = useCartStore();
  const { setCursor, resetCursor } = useCursorStore();

  const cartCount = getCartCount();
  const wishlistCount = wishlist.length;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleSound = () => {
    setIsPlayingAudio(!isPlayingAudio);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#070709]/85 backdrop-blur-md border-b border-white/10 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#F4F1EA] hover:text-[#D4AF37] transition-colors p-2"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-xs tracking-[0.2em] font-medium uppercase text-zinc-300">
            <Link
              href="/shop"
              className="hover:text-[#D4AF37] transition-colors"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              Collection
            </Link>
            <Link
              href="/shop?gender=Him"
              className="hover:text-[#D4AF37] transition-colors"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              Him
            </Link>
            <Link
              href="/shop?gender=Her"
              className="hover:text-[#D4AF37] transition-colors"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              Her
            </Link>
            <Link
              href="/shop?gender=Unisex"
              className="hover:text-[#D4AF37] transition-colors"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              Unisex
            </Link>
            <Link
              href="/story"
              className="hover:text-[#D4AF37] transition-colors"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              Our Story
            </Link>
          </nav>

          {/* Official Brand Logo Image + Typography */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            onMouseEnter={() => setCursor("hover")}
            onMouseLeave={resetCursor}
          >
            <div className="relative w-8 h-8 md:w-9 md:h-9 overflow-hidden rounded-full border border-[#D4AF37]/30 group-hover:border-[#D4AF37] transition-colors">
              <Image
                src="/home/logo.png"
                alt="Sarfaranga Brand Logo"
                fill
                className="object-contain p-1"
                priority
              />
            </div>
            <div className="text-left">
              <span className="font-serif text-xl md:text-2xl tracking-[0.2em] text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors font-semibold block leading-none">
                SARFARANGA
              </span>
              <span className="text-[7px] md:text-[8px] tracking-[0.4em] uppercase text-[#D4AF37] block font-light mt-0.5">
                Haute Parfumerie
              </span>
            </div>
          </Link>

          {/* Actions: Sound, Search, Wishlist, Cart */}
          <div className="flex items-center space-x-5 text-zinc-300">
            {/* Ambient Sound Toggle */}
            <button
              onClick={toggleSound}
              className="hidden sm:flex items-center gap-1.5 text-[10px] tracking-widest font-mono text-zinc-400 hover:text-[#D4AF37] transition-colors p-1"
              title="Toggle Ambient Audio"
            >
              {isPlayingAudio ? <Volume2 size={18} className="text-[#D4AF37]" /> : <VolumeX size={18} />}
              <span className="uppercase">{isPlayingAudio ? "Sound ON" : "Mute"}</span>
            </button>

            <button
              onClick={() => setSearchOpen(true)}
              className="hover:text-[#D4AF37] transition-colors p-1"
              aria-label="Search Fragrances"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              <Search size={20} />
            </button>

            <button
              onClick={() => setWishlistOpen(true)}
              className="relative hover:text-[#D4AF37] transition-colors p-1"
              aria-label="View Wishlist"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-[#D4AF37] text-[#070709] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="relative hover:text-[#D4AF37] transition-colors p-1 flex items-center gap-2"
              aria-label="View Cart"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="bg-[#D4AF37] text-[#070709] text-[10px] font-bold rounded-full px-1.5 py-0.5 min-w-4 text-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileMenu />
    </>
  );
}
