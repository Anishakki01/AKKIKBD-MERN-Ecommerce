import { Product, Review } from "@/types/product";

// ✅ Local product images
import hoodieImg from "@/assets/products/hoodie-1.jpg";
import shoesImg from "@/assets/products/shoes-1.jpg";
import bagImg from "@/assets/products/bag-1.jpg";
import joggersImg from "@/assets/products/joggers-1.jpg";
import tshirtImg from "@/assets/products/tshirt-1.jpg";
import watchImg from "@/assets/products/watch-1.jpg";
import cargoImg from "@/assets/products/cargo-1.jpg";
import sneakerImg from "@/assets/products/sneaker-1.jpg";

export const products: Product[] = [
  {
    id: "1",
    name: "Urban Tech Hoodie",
    brand: "VORTEX",
    price: 789,
    originalPrice: 249,
    image: hoodieImg,
    images: [hoodieImg],
    category: "tops",
    subcategory: "hoodies",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Midnight Black", hex: "#1a1a1a" },
      { name: "Storm Gray", hex: "#4a4a4a" },
      { name: "Electric Orange", hex: "#ff6b35" }
    ],
    rating: 4.8,
    reviewCount: 234,
    description:
      "Premium tech-fabric hoodie with moisture-wicking properties and thermal regulation. Features hidden pockets and reflective details.",
    isNew: true,
    isSale: true,
    stock: 45
  },
  {
    id: "2",
    name: "Velocity Runner Pro",
    brand: "STRIDE",
    price: 1245,
    image: shoesImg,
    category: "shoes",
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: [
      { name: "Coral Flame", hex: "#ff6b35" },
      { name: "Pure White", hex: "#ffffff" },
      { name: "Deep Black", hex: "#0a0a0a" }
    ],
    rating: 4.9,
    reviewCount: 567,
    description:
      "Ultra-lightweight performance running shoes with responsive cushioning and breathable mesh upper.",
    isNew: true,
    stock: 120
  },
  {
    id: "3",
    name: "Minimalist Crossbody",
    brand: "FORMA",
    price: 1129,
    image: bagImg,
    category: "accessories",
    sizes: ["One Size"],
    colors: [
      { name: "Onyx", hex: "#0f0f0f" },
      { name: "Tan", hex: "#d4a574" }
    ],
    rating: 4.7,
    reviewCount: 189,
    description:
      "Sleek crossbody bag crafted from premium vegan leather with adjustable strap and secure magnetic closure.",
    stock: 78
  },
  {
    id: "4",
    name: "Tapered Tech Joggers",
    brand: "VORTEX",
    price: 1149,
    originalPrice: 189,
    image: joggersImg,
    category: "bottoms",
    subcategory: "joggers",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal", hex: "#2d2d2d" },
      { name: "Navy", hex: "#1a2744" }
    ],
    rating: 4.6,
    reviewCount: 312,
    description:
      "Modern tapered joggers with 4-way stretch fabric and zippered pockets. Perfect for training or street style.",
    isSale: true,
    stock: 89
  },
  {
    id: "5",
    name: "Statement Oversized Tee",
    brand: "ECHO",
    price: 1179,
    image: tshirtImg,
    category: "tops",
    subcategory: "t-shirts",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Off White", hex: "#f5f5f0" },
      { name: "Washed Black", hex: "#1f1f1f" },
      { name: "Sage", hex: "#9caf88" }
    ],
    rating: 4.5,
    reviewCount: 456,
    description:
      "Relaxed fit oversized tee made from 100% organic cotton. Features dropped shoulders and premium heavyweight fabric.",
    stock: 234
  },
  {
    id: "6",
    name: "Chronograph Sport Watch",
    brand: "TEMPO",
    price: 395,
    image: watchImg,
    category: "accessories",
    sizes: ["One Size"],
    colors: [
      { name: "Silver/Black", hex: "#1a1a1a" },
      { name: "Gold/Brown", hex: "#8b7355" }
    ],
    rating: 4.9,
    reviewCount: 178,
    description:
      "Precision chronograph with sapphire crystal, 100m water resistance, and Italian leather strap.",
    isNew: true,
    stock: 34
  },
  {
    id: "7",
    name: "Cargo Utility Pants",
    brand: "TERRAIN",
    price: 175,
    image: cargoImg,
    category: "bottoms",
    subcategory: "pants",
    sizes: ["28", "30", "32", "34", "36"],
    colors: [
      { name: "Olive", hex: "#4a5240" },
      { name: "Black", hex: "#0a0a0a" },
      { name: "Khaki", hex: "#c4a77d" }
    ],
    rating: 4.7,
    reviewCount: 223,
    description:
      "Military-inspired cargo pants with multiple utility pockets and durable ripstop fabric.",
    stock: 67
  },
  {
    id: "8",
    name: "Classic Low-Top Sneaker",
    brand: "STRIDE",
    price: 165,
    originalPrice: 195,
    image: sneakerImg,
    category: "shoes",
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: [
      { name: "Clean White", hex: "#ffffff" },
      { name: "Black/Gum", hex: "#1a1a1a" }
    ],
    rating: 4.8,
    reviewCount: 892,
    description:
      "Timeless low-top sneaker with premium leather upper and vulcanized rubber sole.",
    isSale: true,
    stock: 156
  }
];

export const reviews: Review[] = [
  {
    id: "r1",
    productId: "1",
    userName: "Alex M.",
    rating: 5,
    comment:
      "Best hoodie I've ever owned. The fabric quality is insane and it fits perfectly.",
    date: "2024-01-15",
    verified: true
  },
  {
    id: "r2",
    productId: "1",
    userName: "Jordan K.",
    rating: 5,
    comment:
      "The tech fabric actually works! Stayed warm during my morning runs.",
    date: "2024-01-12",
    verified: true
  },
  {
    id: "r3",
    productId: "2",
    userName: "Sam T.",
    rating: 5,
    comment:
      "Ran my first marathon in these. My feet felt great even after 26 miles.",
    date: "2024-01-10",
    verified: true
  }
];
