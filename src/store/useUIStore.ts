import { create } from "zustand";

interface UIState {
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isWishlistOpen: boolean;
  isMobileMenuOpen: boolean;
  isLoading: boolean;
  activePerfumeId: string;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setLoading: (loading: boolean) => void;
  setActivePerfumeId: (id: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isCartOpen: false,
  isSearchOpen: false,
  isWishlistOpen: false,
  isMobileMenuOpen: false,
  isLoading: true,
  activePerfumeId: "naqsh",
  setCartOpen: (open) => set({ isCartOpen: open }),
  setSearchOpen: (open) => set({ isSearchOpen: open }),
  setWishlistOpen: (open) => set({ isWishlistOpen: open }),
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  setLoading: (loading) => set({ isLoading: loading }),
  setActivePerfumeId: (id) => set({ activePerfumeId: id }),
}));
