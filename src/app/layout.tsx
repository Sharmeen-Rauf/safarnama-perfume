import type { Metadata } from "next";
import { Cinzel, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import SearchOverlay from "@/components/search/SearchOverlay";
import CustomCursor from "@/components/ui/CustomCursor";
import Preloader from "@/components/ui/Preloader";

const cinzel = Cinzel({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SARFARANGA — Luxury Perfumes & Haute Parfumerie",
  description:
    "Experience Sarfaranga: Extraordinary haute parfumerie inspired by the Sarfaranga Cold Desert. Artisanal scents crafted with pure oud, rare amber, and intoxicating florals.",
  keywords: [
    "Sarfaranga",
    "Perfume",
    "Luxury Fragrance",
    "Naqsh",
    "Noorèa",
    "Roohi",
    "Zavian",
    "Oud",
    "Pakistan Luxury Perfumes",
  ],
  openGraph: {
    title: "SARFARANGA — Luxury Perfumes",
    description: "Immersive 3D Fragrance Experience & Haute Parfumerie",
    url: "https://sarfaranga.pk",
    siteName: "SARFARANGA",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${jakarta.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#070709] text-[#F4F1EA] selection:bg-[#D4AF37] selection:text-[#070709] custom-cursor-active font-sans overflow-x-hidden">
        <Preloader />
        <CustomCursor />
        <SmoothScrollProvider>
          <Navbar />
          <CartDrawer />
          <SearchOverlay />
          <main className="flex-1 w-full relative">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
