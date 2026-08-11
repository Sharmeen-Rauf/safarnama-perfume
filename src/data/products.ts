export interface FragranceNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: "Original" | "Impression" | "Body Mist" | "Tester Kit" | "Wax";
  gender: "Him" | "Her" | "Unisex";
  price: number; // in PKR
  compareAtPrice?: number;
  description: string;
  shortDescription: string;
  images: string[];
  model3D?: string;
  liquidColor: string;
  accentGlow: string;
  fragranceFamily: string;
  notes: FragranceNotes;
  sizes: string[];
  stock: number;
  featured: boolean;
  newArrival: boolean;
  bestseller: boolean;
  rating: number;
  reviewsCount: number;
}

export const PRODUCTS: Product[] = [
  {
    id: "naqsh",
    slug: "naqsh",
    name: "NAQSH",
    tagline: "The Golden Signature of Sarfaranga",
    category: "Original",
    gender: "Unisex",
    price: 14500,
    compareAtPrice: 16800,
    description:
      "Naqsh captures the warmth of sunlight illuminating the golden dunes of Sarfaranga. Built around rare Cambodian oud, sun-soaked saffron, and rich amber resins, it leaves an indelible mark on all who cross your path.",
    shortDescription: "Artisanal Oud, Warm Saffron & Liquid Amber",
    images: ["/home/naqsh-website.jpg"],
    liquidColor: "#D4AF37",
    accentGlow: "rgba(212, 175, 55, 0.4)",
    fragranceFamily: "Woody Amber & Spiced Oud",
    notes: {
      top: ["Golden Saffron", "Sicilian Bergamot", "Cardamom"],
      heart: ["Damask Rose", "Smoky Incense", "Nutmeg"],
      base: ["Cambodian Oud", "Liquid Amber", "Creamy Sandalwood"],
    },
    sizes: ["50ml", "100ml"],
    stock: 24,
    featured: true,
    newArrival: false,
    bestseller: true,
    rating: 4.95,
    reviewsCount: 142,
  },
  {
    id: "noorea",
    slug: "noorea",
    name: "NOORÈA",
    tagline: "Luminous Velvet & Rose Petals",
    category: "Original",
    gender: "Her",
    price: 12800,
    compareAtPrice: 14500,
    description:
      "Noorèa is an ode to twilight in the high cold desert. Shimmering white florals melt into soft rose absolute, wrapped in warm cashmere wood and radiant white musk. Delicate yet commandingly elegant.",
    shortDescription: "Velvet Bulgarian Rose, Cashmere & White Musk",
    images: ["/home/NOOREA-Website.jpg", "/home/noorae.png"],
    liquidColor: "#E5A0A0",
    accentGlow: "rgba(229, 160, 160, 0.4)",
    fragranceFamily: "Floral Cashmere & Soft Musk",
    notes: {
      top: ["Pink Pepper", "Sparkling Mandarin", "Lychee"],
      heart: ["Bulgarian Rose", "Iris Petals", "Jasmin de Grasse"],
      base: ["White Musk", "Cashmere Wood", "Vanilla Bean"],
    },
    sizes: ["50ml", "100ml"],
    stock: 18,
    featured: true,
    newArrival: true,
    bestseller: false,
    rating: 4.88,
    reviewsCount: 98,
  },
  {
    id: "roohi",
    slug: "roohi",
    name: "ROOHI",
    tagline: "The Soul of Midnight Oud",
    category: "Original",
    gender: "Him",
    price: 15200,
    compareAtPrice: 17500,
    description:
      "Roohi embodies the mysterious dark night of Sarfaranga. Deep obsidian leather, roasted coffee bean, aged cedar, and intense dark oud create an intoxicating trail of unyielding charisma.",
    shortDescription: "Dark Leather, Roasted Coffee & Aged Obsidian Oud",
    images: ["/home/Roohi-website-300x300.jpg"],
    liquidColor: "#3D2B1F",
    accentGlow: "rgba(180, 120, 70, 0.35)",
    fragranceFamily: "Dark Smoky Oud & Leather",
    notes: {
      top: ["Black Pepper", "Smoky Tobacco", "Dark Plum"],
      heart: ["Roasted Coffee Bean", "Tuscan Leather", "Cedarwood"],
      base: ["Dark Aged Oud", "Vetiver", "Black Amber"],
    },
    sizes: ["50ml", "100ml"],
    stock: 12,
    featured: true,
    newArrival: false,
    bestseller: true,
    rating: 4.97,
    reviewsCount: 186,
  },
  {
    id: "zavian",
    slug: "zavian",
    name: "ZAVIAN",
    tagline: "Cold Desert Breeze & Icy Bergamot",
    category: "Original",
    gender: "Unisex",
    price: 11900,
    compareAtPrice: 13500,
    description:
      "Zavian captures the crisp mountain air swirling over frozen sand. Bright grapefruit and icy mint blend into aromatic sage and marine ambergris for an electrifying rush of ultra-pure freshness.",
    shortDescription: "Icy Bergamot, Frost Mint & Marine Ambergris",
    images: ["/home/zavian-website-300x300.jpg"],
    liquidColor: "#7AA2B8",
    accentGlow: "rgba(122, 162, 184, 0.4)",
    fragranceFamily: "Fresh Citrus & Cold Aromatic",
    notes: {
      top: ["Frozen Mint", "Italian Bergamot", "Pink Grapefruit"],
      heart: ["Clary Sage", "Sea Salt Accord", "Lavender"],
      base: ["Marine Ambergris", "Clean Cedar", "White Amber"],
    },
    sizes: ["50ml", "100ml"],
    stock: 30,
    featured: true,
    newArrival: true,
    bestseller: false,
    rating: 4.82,
    reviewsCount: 64,
  },
  {
    id: "shaheen",
    slug: "shaheen",
    name: "SHAHEEN",
    tagline: "The Imperial Eagle of Sarfaranga",
    category: "Original",
    gender: "Him",
    price: 16500,
    description:
      "A soaring expression of strength and noble presence. Fresh wild herbs, smoky birch tar, and rich ambergris soar above a bed of royal oakmoss.",
    shortDescription: "Wild Herbs, Birch Tar & Royal Ambergris",
    images: ["/home/shaheen.jpeg"],
    liquidColor: "#C59B27",
    accentGlow: "rgba(197, 155, 39, 0.4)",
    fragranceFamily: "Imperial Spiced Leather",
    notes: {
      top: ["Wild Thyme", "Ceylon Cardamom", "Bergamot"],
      heart: ["Birch Tar", "Smoky Vetiver", "Nutmeg"],
      base: ["Royal Ambergris", "Oakmoss", "Dark Musk"],
    },
    sizes: ["50ml", "100ml"],
    stock: 15,
    featured: true,
    newArrival: true,
    bestseller: false,
    rating: 4.94,
    reviewsCount: 52,
  },
  {
    id: "tester-discovery-set",
    slug: "tester-discovery-set",
    name: "SARFARANGA DISCOVERY VAULT",
    tagline: "The Complete Haute Collection",
    category: "Tester Kit",
    gender: "Unisex",
    price: 4900,
    compareAtPrice: 6500,
    description:
      "Explore all signature Sarfaranga fragrances in 5ml spray vials housed in an embossed velvet hard case. Includes Naqsh, Noorèa, Roohi, Zavian, and Shaheen.",
    shortDescription: "5 x 5ml Luxury Vials in Velvet Case",
    images: ["/home/ChatGPT-Image-May-29-2026-08_51_40-AM-300x300.png"],
    liquidColor: "#D4AF37",
    accentGlow: "rgba(212, 175, 55, 0.5)",
    fragranceFamily: "Discovery Set",
    notes: {
      top: ["All Signature Tops"],
      heart: ["All Signature Hearts"],
      base: ["All Signature Bases"],
    },
    sizes: ["5 x 5ml"],
    stock: 50,
    featured: true,
    newArrival: false,
    bestseller: true,
    rating: 4.99,
    reviewsCount: 310,
  },
];

export const CATEGORIES = [
  "All",
  "Original",
  "Impression",
  "Body Mist",
  "Tester Kit",
  "Wax",
];

export const GENDERS = ["All", "Him", "Her", "Unisex"];
