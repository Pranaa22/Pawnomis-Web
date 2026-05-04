import type { Product, ProductCategory } from "@/types/product";
export type CategoryFilter = "All" | ProductCategory;
export const categories: CategoryFilter[] = ["All", "Belt", "Accessories"];

export const products: Product[] = [
  {
    id: "pwm-001",
    slug: "pawnomis-lunapyt-belt",
    name: "Pawnomis Lunapyth Belt",
    price: 136000,
    category: "Belt",
    images: [
        "/products/lunapyth/1.jpg",
        "/products/lunapyth/2.jpg",
        "/products/lunapyth/3.jpg",
        "/products/lunapyth/4.jpg",
        "/products/lunapyth/5.jpg",
        "/products/lunapyth/6.jpg",
    ],
 

    description:
      "Synthetic snake texture belt. Clean hardware, easy to style for daily streetwear.",
    shopeeUrl: "https://id.shp.ee/GrAHmbR",
    tags: ["snake", "belt", "streetwear"],
    stock: 7,
    weightGrams: 500,
    sizes: ["S", "M", "L", "XL", "XXL"],
    details: [
      "Synthetic snake texture",
      "Metal buckle hardware",
      "Unisex fit",
      "Easy to mix & match",
    ],
  },
  {
    id: "pwm-002",
    slug: "pawnomis-lunamoon-belt",
    name: "Pawnomis Lunamoon Belt",
    price: 136000,
    category: "Belt",
    images: [
        "/products/lunamoon/1.jpg",
        "/products/lunamoon/2.jpg",
        "/products/lunamoon/3.jpg",
        "/products/lunamoon/4.jpg",
        "/products/lunamoon/5.jpg",
    ],
    description:
      "Croco-inspired texture with subtle maroon attitude. Premium feel, minimal silhouette.",
    shopeeUrl: "https://id.shp.ee/stXdR7G",
    tags: ["croco", "maroon", "premium"],
    stock: 3,
    weightGrams: 500,
    sizes: ["S", "M", "L", "XL", "XXL"],
    details: [
      "Croco texture (synthetic)",
      "Maroon accent vibe",
      "Solid buckle hardware",
      "Streetwear-ready",
    ],
  },
  {
    id: "pwm-003",
    slug: "pawnomis-stellar-bloom-v-men-belt",
    name: "Pawnomis Stellar Bloom V Men Belt",
    price: 150000,
    category: "Belt",
     images: [
        "/products/sb5men/1.jpg",
        "/products/sb5men/2.jpg",
        "/products/sb5men/3.jpg",
        "/products/sb5men/4.jpg",
        "/products/sb5men/5.jpg",
        "/products/sb5men/6.jpg",
    ],
    description:
      "Edgy spike details with clean layout. Built to stand out but still wearable daily.",
    shopeeUrl: "https://id.shp.ee/F6ySKTk",
    tags: ["spike", "studs", "black"],
    stock: 0,
    weightGrams: 500,
    sizes: ["S", "M", "L", "XL", "XXL"],
    details: [
      "Spike studs detail",
      "Durable strap material",
      "Metal buckle",
      "Statement piece",
    ],
  },
  {
    id: "pwm-004",
    slug: "pawnomis-stellar-bloom-v-women-belt",
    name: "Pawnomis Stellar Bloom V Women Belt",
    price: 150000,
    category: "Belt",
    images: [
        "/products/sb5women/1.jpg",
        "/products/sb5women/2.jpg",
        "/products/sb5women/3.jpg",
        "/products/sb5women/4.jpg",
        "/products/sb5women/5.jpg",
        "/products/sb5women/6.jpg",
    ],
    description:
      "Diamond-like hardware accent. Clean base, sharp detail—premium streetwear energy.",
    shopeeUrl: "https://shopee.co.id/",
    tags: ["diamond", "hardware", "premium"],
    stock: 4,
    weightGrams: 500,
    sizes: ["S", "M", "L", "XL", "XXL"],
    details: [
      "Diamond-style hardware",
      "Minimal strap design",
      "Unisex",
      "Premium finishing",
    ],
  },
  {
    id: "pwm-005",
    slug: "pawnomis-stellar-bloom-iv-(white)-belt",
    name: "Pawnomis Stellar Bloom IV (White) Belt",
    price: 136000,
    category: "Belt",
    images: [
        "/products/sb4white/1.jpg",
        "/products/sb4white/2.jpg",
        "/products/sb4white/3.jpg",
        "/products/sb4white/4.jpg",
        "/products/sb4white/5.jpg",
    ],
    description:
      "Muted graphite with croco texture impression. Subtle but unmistakably edgy.",
    shopeeUrl: "https://shopee.co.id/",
    tags: ["python", "graphite", "y2k"],
    stock: 9,
    weightGrams: 500,
    sizes: ["S", "M", "L", "XL", "XXL"],
    details: [
      "Python texture (synthetic)",
      "Graphite tone",
      "Solid buckle",
      "Everyday wear",
    ],
  },
  {
    id: "pwm-006",
    slug: "pawnomis-stellar-bloom-iv-(green)-belt",
    name: "Pawnomis Stellar Bloom IV (Green) Belt",
    price: 136000,
    category: "Belt",
    images: [
        "/products/sb4green/1.jpg",
        "/products/sb4green/2.jpg",
        "/products/sb4green/3.jpg",
        "/products/sb4green/4.jpg",
        "/products/sb4green/5.jpg",
    ],
    description:
      "Minimal chain keyclip accessory. Clean hardware. Adds detail to your fit.",
    shopeeUrl: "https://shopee.co.id/",
    tags: ["chain", "accessories", "hardware"],
    stock: 14,
    weightGrams: 180,
    sizes: ["S", "M", "L", "XL", "XXL"], // mock; kept consistent for UI
    details: [
      "Metal chain accessory",
      "Clip hardware",
      "Lightweight",
      "Daily styling piece",
    ],
  },
  {
    id: "pwm-007",
    slug: "pawnomis-crovane-belt",
    name: "Pawnomis Crovane Belt",
    price: 116999,
    category: "Belt",
     images: [
        "/products/crovane/1.jpg",
        "/products/crovane/2.jpg",
        "/products/crovane/3.jpg",
        "/products/crovane/4.jpg",
        "/products/crovane/5.jpg",
    ],
    description:
      "Diamond rivet pack for custom styling. For subtle shine without overdoing it.",
    shopeeUrl: "https://shopee.co.id/",
    tags: ["rivet", "diamond", "custom"],
    stock: 5,
    weightGrams: 330,
    sizes: ["S", "M", "L", "XL", "XXL"],
    details: ["Diamond-style rivets", "DIY-friendly", "Lightweight pack", "Edgy accent"],
  },

  {
    id: "pwm-008",
    slug: "pawnomis-mechablet",
    name: "Pawnomis Mechabelt",
    price: 133400,
    category: "Accessories",
     images: [
        "/products/mechabelt/1.png",
        "/products/mechabelt/2.png",
        "/products/mechabelt/3.png",
    ],
    description:
      "Minimal silver buckle accessory. Clean, simple, and premium-looking.",
    shopeeUrl: "https://shopee.co.id/",
    tags: ["buckle", "silver", "minimal"],
    stock: 11,
    weightGrams: 220,
    sizes: ["S", "M", "L", "XL", "XXL"],
    details: ["Silver hardware", "Minimal silhouette", "Premium finish", "Easy pairing"],
  },
];

export function getProductBySlug(slug: string) {
  const s = slug.toLowerCase();
  return products.find((p) => p.slug.toLowerCase() === s);
}

export function formatIDR(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}
