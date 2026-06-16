import type { Locale } from "@/i18n/routing";

type Localized<T> = Record<Locale, T>;

export type Product = {
  id: string;
  slug: string;
  name: Localized<string>;
  subtitle: Localized<string>;
  shortDescription: Localized<string>;
  story: Localized<string>;
  price: number;
  compareAtPrice?: number;
  currency: "USD";
  category: "Throws" | "Blankets" | "Scarves" | "Limited Editions";
  material: Localized<string>;
  composition: Localized<string>;
  originCountry: Localized<string>;
  originRegion: Localized<string>;
  artisanGroup: Localized<string>;
  timeToMake: Localized<string>;
  measurements: Localized<string>;
  weight: Localized<string>;
  colors: Localized<string[]>;
  images: string[];
  careInstructions: Localized<string[]>;
  shippingInfo: Localized<string>;
  inventoryStatus: Localized<string>;
  tags: Localized<string[]>;
  isLimitedEdition?: boolean;
  isBestSeller?: boolean;
};

export type Category = {
  name: Localized<string>;
  href: string;
  description: Localized<string>;
  image: string;
};

const imageParams = "auto=format&fit=crop&w=1400&q=85";

export const products: Product[] = [
  {
    id: "altiplano-throw",
    slug: "altiplano-baby-alpaca-throw",
    name: {
      en: "Altiplano Baby Alpaca Throw",
      es: "Manta Altiplano de baby alpaca"
    },
    subtitle: {
      en: "Handwoven in Bolivia",
      es: "Tejida en Bolivia"
    },
    shortDescription: {
      en: "A soft, lightweight alpaca throw woven in earthy tones inspired by the Bolivian highlands.",
      es: "Una manta suave y ligera de alpaca, tejida en tonos tierra inspirados en el altiplano boliviano."
    },
    story: {
      en: "Woven in small batches by skilled Bolivian makers, this throw celebrates the warmth and quiet texture of alpaca fiber. Each piece is made slowly using traditional techniques, resulting in a timeless textile for modern homes.",
      es: "Tejida en pequeños lotes por artesanos bolivianos especializados, esta manta celebra la calidez y textura serena de la fibra de alpaca. Cada pieza se elabora con calma usando técnicas tradicionales para crear un textil atemporal para hogares modernos."
    },
    price: 189,
    compareAtPrice: 228,
    currency: "USD",
    category: "Throws",
    material: {
      en: "Baby alpaca",
      es: "Baby alpaca"
    },
    composition: {
      en: "100% baby alpaca fiber",
      es: "100% fibra baby alpaca"
    },
    originCountry: {
      en: "Bolivia",
      es: "Bolivia"
    },
    originRegion: {
      en: "Bolivian Andes",
      es: "Andes bolivianos"
    },
    artisanGroup: {
      en: "Andean textile workshop",
      es: "Taller textil andino"
    },
    timeToMake: {
      en: "5-7 days",
      es: "5-7 días"
    },
    measurements: {
      en: "70 in L x 50 in W / 178 x 127 cm",
      es: "178 x 127 cm / 70 x 50 in"
    },
    weight: {
      en: "1.8 lb / 0.8 kg",
      es: "0.8 kg / 1.8 lb"
    },
    colors: {
      en: ["Sand", "Clay", "Charcoal", "Ivory"],
      es: ["Arena", "Arcilla", "Carbón", "Marfil"]
    },
    images: [
      `https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?${imageParams}`,
      `https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?${imageParams}`,
      `https://images.unsplash.com/photo-1615874959474-d609969a20ed?${imageParams}`,
      `https://images.unsplash.com/photo-1598928636135-d146006ff4be?${imageParams}`
    ],
    careInstructions: {
      en: [
        "Dry clean recommended for long-term softness.",
        "For small care moments, gently air and brush with clean hands.",
        "Store folded in a breathable cotton bag away from direct sun."
      ],
      es: [
        "Se recomienda lavado en seco para conservar la suavidad.",
        "Para cuidados puntuales, airear suavemente y manipular con manos limpias.",
        "Guardar doblada en una bolsa de algodón transpirable, lejos del sol directo."
      ]
    },
    shippingInfo: {
      en: "Ships worldwide from Bolivia or our fulfillment partner in 5-10 business days.",
      es: "Enviamos a todo el mundo desde Bolivia o desde un aliado logístico en 5-10 días hábiles."
    },
    inventoryStatus: {
      en: "In stock. Ready to ship.",
      es: "Disponible. Lista para enviar."
    },
    tags: {
      en: ["Limited Batch", "Best Seller", "Handwoven"],
      es: ["Lote limitado", "Más vendida", "Tejida"]
    },
    isBestSeller: true
  },
  {
    id: "sajama-blanket",
    slug: "sajama-alpaca-bed-blanket",
    name: {
      en: "Sajama Alpaca Bed Blanket",
      es: "Frazada Sajama de alpaca"
    },
    subtitle: {
      en: "Warmth for quiet bedrooms",
      es: "Calidez para dormitorios serenos"
    },
    shortDescription: {
      en: "A generous alpaca blanket with a smooth hand feel and subtle highland-inspired banding.",
      es: "Una frazada amplia de alpaca, de tacto suave y franjas sutiles inspiradas en el paisaje altoandino."
    },
    story: {
      en: "Designed for cool evenings and layered interiors, the Sajama blanket brings natural warmth without heaviness. The palette is drawn from volcanic stone, winter grass and the soft shade of undyed fiber.",
      es: "Diseñada para noches frescas e interiores con capas, la frazada Sajama aporta calidez natural sin sentirse pesada. Su paleta toma inspiración de la piedra volcánica, los pastos de invierno y la suavidad de la fibra sin teñir."
    },
    price: 268,
    currency: "USD",
    category: "Blankets",
    material: {
      en: "Alpaca blend",
      es: "Mezcla de alpaca"
    },
    composition: {
      en: "Alpaca fiber with fine wool support",
      es: "Fibra de alpaca con soporte de lana fina"
    },
    originCountry: {
      en: "Bolivia",
      es: "Bolivia"
    },
    originRegion: {
      en: "Oruro highlands",
      es: "Altiplano de Oruro"
    },
    artisanGroup: {
      en: "Family weaving atelier",
      es: "Atelier textil familiar"
    },
    timeToMake: {
      en: "7-10 days",
      es: "7-10 días"
    },
    measurements: {
      en: "90 in L x 72 in W / 229 x 183 cm",
      es: "229 x 183 cm / 90 x 72 in"
    },
    weight: {
      en: "3.4 lb / 1.5 kg",
      es: "1.5 kg / 3.4 lb"
    },
    colors: {
      en: ["Oat", "Stone", "Deep Brown"],
      es: ["Avena", "Piedra", "Marrón profundo"]
    },
    images: [
      `https://images.unsplash.com/photo-1618220179428-22790b461013?${imageParams}`,
      `https://images.unsplash.com/photo-1616627561950-9f746e330187?${imageParams}`,
      `https://images.unsplash.com/photo-1600121848594-d8644e57abab?${imageParams}`
    ],
    careInstructions: {
      en: [
        "Dry clean for best results.",
        "Air between uses instead of frequent washing.",
        "Avoid high heat and machine drying."
      ],
      es: [
        "Lavar en seco para mejores resultados.",
        "Airear entre usos en lugar de lavar con frecuencia.",
        "Evitar calor alto y secadora."
      ]
    },
    shippingInfo: {
      en: "Ships worldwide in protective packaging with tracking.",
      es: "Envío internacional con empaque protector y seguimiento."
    },
    inventoryStatus: {
      en: "Low stock. Small batch available.",
      es: "Pocas unidades. Lote pequeño disponible."
    },
    tags: {
      en: ["Small Batch", "Bedroom"],
      es: ["Lote pequeño", "Dormitorio"]
    },
    isLimitedEdition: true
  },
  {
    id: "valle-scarf",
    slug: "valle-alpaca-scarf",
    name: {
      en: "Valle Alpaca Scarf",
      es: "Chalina Valle de alpaca"
    },
    subtitle: {
      en: "Soft alpaca for everyday layering",
      es: "Alpaca suave para usar todos los días"
    },
    shortDescription: {
      en: "A refined alpaca scarf in a compact weave, finished with soft fringe and natural drape.",
      es: "Una chalina refinada de alpaca, con tejido compacto, flecos suaves y caída natural."
    },
    story: {
      en: "The Valle scarf is made for travel, gifting and daily warmth. Its colors echo dry valley clay, pale morning light and charcoal mountain roads.",
      es: "La chalina Valle está pensada para viajar, regalar y abrigar cada día. Sus colores evocan la arcilla de los valles secos, la luz clara de la mañana y los caminos oscuros de montaña."
    },
    price: 96,
    currency: "USD",
    category: "Scarves",
    material: {
      en: "Baby alpaca blend",
      es: "Mezcla de baby alpaca"
    },
    composition: {
      en: "Baby alpaca fiber with fine wool support",
      es: "Fibra baby alpaca con soporte de lana fina"
    },
    originCountry: {
      en: "Bolivia",
      es: "Bolivia"
    },
    originRegion: {
      en: "La Paz region",
      es: "Región de La Paz"
    },
    artisanGroup: {
      en: "Small weaving studio",
      es: "Pequeño estudio textil"
    },
    timeToMake: {
      en: "2-4 days",
      es: "2-4 días"
    },
    measurements: {
      en: "76 in L x 12 in W / 193 x 30 cm",
      es: "193 x 30 cm / 76 x 12 in"
    },
    weight: {
      en: "0.5 lb / 0.23 kg",
      es: "0.23 kg / 0.5 lb"
    },
    colors: {
      en: ["Ivory", "Clay", "Charcoal"],
      es: ["Marfil", "Arcilla", "Carbón"]
    },
    images: [
      `https://images.unsplash.com/photo-1601924638867-3ec6a8f26f07?${imageParams}`,
      `https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?${imageParams}`,
      `https://images.unsplash.com/photo-1618354691373-d851c5c3a990?${imageParams}`
    ],
    careInstructions: {
      en: [
        "Dry clean recommended.",
        "Fold gently instead of hanging for long storage.",
        "Keep away from sharp jewelry."
      ],
      es: [
        "Se recomienda lavado en seco.",
        "Doblar suavemente en lugar de colgar durante periodos largos.",
        "Mantener lejos de joyería o accesorios filosos."
      ]
    },
    shippingInfo: {
      en: "Ships worldwide in 3-7 business days.",
      es: "Envío internacional en 3-7 días hábiles."
    },
    inventoryStatus: {
      en: "In stock.",
      es: "Disponible."
    },
    tags: {
      en: ["Gift Ready", "Travel"],
      es: ["Lista para regalo", "Viaje"]
    }
  },
  {
    id: "uyuni-edition",
    slug: "uyuni-limited-edition-throw",
    name: {
      en: "Uyuni Limited Edition Throw",
      es: "Manta Uyuni de edición limitada"
    },
    subtitle: {
      en: "A numbered small-batch release",
      es: "Una edición numerada de lote pequeño"
    },
    shortDescription: {
      en: "A collectible alpaca throw with a pale neutral field and restrained clay border detail.",
      es: "Una manta coleccionable de alpaca, con base neutra clara y un detalle sobrio de borde en tono arcilla."
    },
    story: {
      en: "Inspired by Bolivia's salt flats and wide Andean horizon, the Uyuni release is intentionally understated. It is made in a limited run for interiors that favor texture over ornament.",
      es: "Inspirada en el salar de Bolivia y el horizonte amplio de los Andes, la edición Uyuni es deliberadamente sobria. Se produce en tiraje limitado para interiores que valoran la textura por encima del ornamento."
    },
    price: 224,
    currency: "USD",
    category: "Limited Editions",
    material: {
      en: "Alpaca fiber",
      es: "Fibra de alpaca"
    },
    composition: {
      en: "Alpaca fiber with fine wool support",
      es: "Fibra de alpaca con soporte de lana fina"
    },
    originCountry: {
      en: "Bolivia",
      es: "Bolivia"
    },
    originRegion: {
      en: "Altiplano",
      es: "Altiplano"
    },
    artisanGroup: {
      en: "Andean textile workshop",
      es: "Taller textil andino"
    },
    timeToMake: {
      en: "6-8 days",
      es: "6-8 días"
    },
    measurements: {
      en: "72 in L x 52 in W / 183 x 132 cm",
      es: "183 x 132 cm / 72 x 52 in"
    },
    weight: {
      en: "2.1 lb / 0.95 kg",
      es: "0.95 kg / 2.1 lb"
    },
    colors: {
      en: ["Salt", "Sand", "Clay"],
      es: ["Sal", "Arena", "Arcilla"]
    },
    images: [
      `https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?${imageParams}`,
      `https://images.unsplash.com/photo-1519710164239-da123dc03ef4?${imageParams}`,
      `https://images.unsplash.com/photo-1615873968403-89e068629265?${imageParams}`
    ],
    careInstructions: {
      en: [
        "Dry clean recommended.",
        "Avoid direct prolonged sunlight.",
        "Store folded with natural cedar or lavender."
      ],
      es: [
        "Se recomienda lavado en seco.",
        "Evitar exposición prolongada al sol directo.",
        "Guardar doblada con cedro natural o lavanda."
      ]
    },
    shippingInfo: {
      en: "Ships worldwide while the batch is available.",
      es: "Envío internacional mientras el lote esté disponible."
    },
    inventoryStatus: {
      en: "Limited batch. Fewer than 20 pieces planned.",
      es: "Lote limitado. Menos de 20 piezas planificadas."
    },
    tags: {
      en: ["Limited Batch", "Numbered Release"],
      es: ["Lote limitado", "Edición numerada"]
    },
    isLimitedEdition: true
  }
];

export const categories: Category[] = [
  {
    name: {
      en: "Alpaca Throws",
      es: "Mantas de alpaca"
    },
    href: "/shop?category=Throws",
    description: {
      en: "Soft layers for sofas, reading chairs and quiet evenings.",
      es: "Capas suaves para sofás, rincones de lectura y noches tranquilas."
    },
    image: `https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?${imageParams}`
  },
  {
    name: {
      en: "Bed Blankets",
      es: "Frazadas de cama"
    },
    href: "/shop?category=Blankets",
    description: {
      en: "Generous alpaca warmth for bedrooms and layered interiors.",
      es: "Calidez generosa de alpaca para dormitorios e interiores con capas."
    },
    image: `https://images.unsplash.com/photo-1618220179428-22790b461013?${imageParams}`
  },
  {
    name: {
      en: "Scarves & Shawls",
      es: "Chalinas y accesorios"
    },
    href: "/shop?category=Scarves",
    description: {
      en: "Refined alpaca accessories for gifting and travel.",
      es: "Accesorios refinados de alpaca para regalar y viajar."
    },
    image: `https://images.unsplash.com/photo-1601924638867-3ec6a8f26f07?${imageParams}`
  },
  {
    name: {
      en: "Limited Editions",
      es: "Ediciones limitadas"
    },
    href: "/shop?category=Limited%20Editions",
    description: {
      en: "Numbered releases woven slowly in small Andean batches.",
      es: "Lanzamientos numerados, tejidos con calma en pequeños lotes andinos."
    },
    image: `https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?${imageParams}`
  }
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
