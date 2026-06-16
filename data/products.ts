export type Product = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  story: string;
  price: number;
  compareAtPrice?: number;
  currency: "USD";
  category: "Throws" | "Blankets" | "Scarves" | "Limited Editions";
  material: string;
  composition: string;
  originCountry: string;
  originRegion: string;
  artisanGroup: string;
  timeToMake: string;
  measurements: string;
  weight: string;
  colors: string[];
  images: string[];
  careInstructions: string[];
  shippingInfo: string;
  inventoryStatus: string;
  tags: string[];
  isLimitedEdition?: boolean;
  isBestSeller?: boolean;
};

const imageParams = "auto=format&fit=crop&w=1400&q=85";

export const products: Product[] = [
  {
    id: "altiplano-throw",
    slug: "altiplano-baby-alpaca-throw",
    name: "Altiplano Baby Alpaca Throw",
    subtitle: "Handwoven in Bolivia",
    shortDescription:
      "A soft, lightweight alpaca throw woven in earthy tones inspired by the Bolivian highlands.",
    story:
      "Woven in small batches by skilled Bolivian makers, this throw celebrates the warmth and quiet texture of alpaca fiber. Each piece is made slowly using traditional techniques, resulting in a timeless textile for modern homes.",
    price: 189,
    compareAtPrice: 228,
    currency: "USD",
    category: "Throws",
    material: "Baby alpaca",
    composition: "100% baby alpaca fiber",
    originCountry: "Bolivia",
    originRegion: "Bolivian Andes",
    artisanGroup: "Andean textile workshop",
    timeToMake: "5-7 days",
    measurements: "70 in L x 50 in W",
    weight: "1.8 lb",
    colors: ["Sand", "Clay", "Charcoal", "Ivory"],
    images: [
      `https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?${imageParams}`,
      `https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?${imageParams}`,
      `https://images.unsplash.com/photo-1615874959474-d609969a20ed?${imageParams}`,
      `https://images.unsplash.com/photo-1598928636135-d146006ff4be?${imageParams}`
    ],
    careInstructions: [
      "Dry clean recommended for long-term softness.",
      "For small care moments, gently air and brush with clean hands.",
      "Store folded in a breathable cotton bag away from direct sun."
    ],
    shippingInfo: "Ships worldwide from Bolivia or our fulfillment partner in 5-10 business days.",
    inventoryStatus: "In stock. Ready to ship.",
    tags: ["Limited Batch", "Best Seller", "Handwoven"],
    isBestSeller: true
  },
  {
    id: "sajama-blanket",
    slug: "sajama-alpaca-bed-blanket",
    name: "Sajama Alpaca Bed Blanket",
    subtitle: "Warmth for quiet bedrooms",
    shortDescription:
      "A generous alpaca blanket with a smooth hand feel and subtle highland-inspired banding.",
    story:
      "Designed for cool evenings and layered interiors, the Sajama blanket brings natural warmth without heaviness. The palette is drawn from volcanic stone, winter grass and the soft shade of undyed fiber.",
    price: 268,
    currency: "USD",
    category: "Blankets",
    material: "Alpaca blend",
    composition: "Alpaca fiber with fine wool support",
    originCountry: "Bolivia",
    originRegion: "Oruro highlands",
    artisanGroup: "Family weaving atelier",
    timeToMake: "7-10 days",
    measurements: "90 in L x 72 in W",
    weight: "3.4 lb",
    colors: ["Oat", "Stone", "Deep Brown"],
    images: [
      `https://images.unsplash.com/photo-1618220179428-22790b461013?${imageParams}`,
      `https://images.unsplash.com/photo-1616627561950-9f746e330187?${imageParams}`,
      `https://images.unsplash.com/photo-1600121848594-d8644e57abab?${imageParams}`
    ],
    careInstructions: [
      "Dry clean for best results.",
      "Air between uses instead of frequent washing.",
      "Avoid high heat and machine drying."
    ],
    shippingInfo: "Ships worldwide in protective packaging with tracking.",
    inventoryStatus: "Low stock. Small batch available.",
    tags: ["Small Batch", "Bedroom"],
    isLimitedEdition: true
  },
  {
    id: "valle-scarf",
    slug: "valle-alpaca-scarf",
    name: "Valle Alpaca Scarf",
    subtitle: "Soft alpaca for everyday layering",
    shortDescription:
      "A refined alpaca scarf in a compact weave, finished with soft fringe and natural drape.",
    story:
      "The Valle scarf is made for travel, gifting and daily warmth. Its colors echo dry valley clay, pale morning light and charcoal mountain roads.",
    price: 96,
    currency: "USD",
    category: "Scarves",
    material: "Baby alpaca blend",
    composition: "Baby alpaca fiber with fine wool support",
    originCountry: "Bolivia",
    originRegion: "La Paz region",
    artisanGroup: "Small weaving studio",
    timeToMake: "2-4 days",
    measurements: "76 in L x 12 in W",
    weight: "0.5 lb",
    colors: ["Ivory", "Clay", "Charcoal"],
    images: [
      `https://images.unsplash.com/photo-1601924638867-3ec6a8f26f07?${imageParams}`,
      `https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?${imageParams}`,
      `https://images.unsplash.com/photo-1618354691373-d851c5c3a990?${imageParams}`
    ],
    careInstructions: [
      "Dry clean recommended.",
      "Fold gently instead of hanging for long storage.",
      "Keep away from sharp jewelry."
    ],
    shippingInfo: "Ships worldwide in 3-7 business days.",
    inventoryStatus: "In stock.",
    tags: ["Gift Ready", "Travel"]
  },
  {
    id: "uyuni-edition",
    slug: "uyuni-limited-edition-throw",
    name: "Uyuni Limited Edition Throw",
    subtitle: "A numbered small-batch release",
    shortDescription:
      "A collectible alpaca throw with a pale neutral field and restrained clay border detail.",
    story:
      "Inspired by Bolivia's salt flats and wide Andean horizon, the Uyuni release is intentionally understated. It is made in a limited run for interiors that favor texture over ornament.",
    price: 224,
    currency: "USD",
    category: "Limited Editions",
    material: "Alpaca fiber",
    composition: "Alpaca fiber with fine wool support",
    originCountry: "Bolivia",
    originRegion: "Altiplano",
    artisanGroup: "Andean textile workshop",
    timeToMake: "6-8 days",
    measurements: "72 in L x 52 in W",
    weight: "2.1 lb",
    colors: ["Salt", "Sand", "Clay"],
    images: [
      `https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?${imageParams}`,
      `https://images.unsplash.com/photo-1519710164239-da123dc03ef4?${imageParams}`,
      `https://images.unsplash.com/photo-1615873968403-89e068629265?${imageParams}`
    ],
    careInstructions: [
      "Dry clean recommended.",
      "Avoid direct prolonged sunlight.",
      "Store folded with natural cedar or lavender."
    ],
    shippingInfo: "Ships worldwide while the batch is available.",
    inventoryStatus: "Limited batch. Fewer than 20 pieces planned.",
    tags: ["Limited Batch", "Numbered Release"],
    isLimitedEdition: true
  }
];

export const categories = [
  {
    name: "Alpaca Throws",
    href: "/shop?category=Throws",
    description: "Soft layers for sofas, reading chairs and quiet evenings.",
    image: `https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?${imageParams}`
  },
  {
    name: "Bed Blankets",
    href: "/shop?category=Blankets",
    description: "Generous alpaca warmth for bedrooms and layered interiors.",
    image: `https://images.unsplash.com/photo-1618220179428-22790b461013?${imageParams}`
  },
  {
    name: "Scarves & Shawls",
    href: "/shop?category=Scarves",
    description: "Refined alpaca accessories for gifting and travel.",
    image: `https://images.unsplash.com/photo-1601924638867-3ec6a8f26f07?${imageParams}`
  },
  {
    name: "Limited Editions",
    href: "/shop?category=Limited%20Editions",
    description: "Numbered releases woven slowly in small Andean batches.",
    image: `https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?${imageParams}`
  }
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
