/**
 * Seeded placeholder catalog (24 products, 6 categories, 4 collections) for Phase 2.
 * Served exclusively through MockProductRepository behind src/lib/db so Phase 3
 * can switch to Supabase without touching any storefront UI.
 */

import type {
  Category,
  Collection,
  Product,
  ProductImage,
  ProductVariant,
  TextileType,
} from "@/types";

/** Subtle blush SVG blur data URL for zero-CLS next/image placeholders. */
export const BLUSH_BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjMwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRjlFMkVBIi8+PC9zdmc+";

export const SEED_CATEGORIES: Category[] = [
  {
    id: "cat-outerwear",
    slug: "outerwear",
    name: "Outerwear & Coats",
    description: "Sculpted wrap coats, architectural trenches, and layered outerwear.",
  },
  {
    id: "cat-tailoring",
    slug: "tailoring",
    name: "Tailoring & Sets",
    description: "Sharp contemporary blazers, co-ords, and full suiting in heritage textiles.",
  },
  {
    id: "cat-dresses",
    slug: "dresses-kaftans",
    name: "Dresses & Kaftans",
    description: "Fluid silk kaftans, draped midi silhouettes, and occasion dresses.",
  },
  {
    id: "cat-shirts",
    slug: "shirts-tunics",
    name: "Shirts & Tunics",
    description: "Relaxed hand-loomed overshirts, studio tunics, and everyday tops.",
  },
  {
    id: "cat-trousers",
    slug: "trousers-skirts",
    name: "Trousers & Skirts",
    description: "Wide-leg tailored trousers and sculpted wrap skirts cut for movement.",
  },
  {
    id: "cat-youth",
    slug: "youth-family",
    name: "Youth & Family",
    description: "Coordinating heirloom pieces tailored for younger ages and multi-generational dressing.",
  },
];

export const SEED_COLLECTIONS: Collection[] = [
  {
    id: "col-adire",
    slug: "adire",
    name: "Adire Edit",
    tagline: "Hand-dyed Yoruba resist-patterned silk and cotton silhouettes.",
    heroImageUrl: "/images/editorial/adire-craft.jpg",
  },
  {
    id: "col-mudcloth",
    slug: "mudcloth",
    name: "Mudcloth Tailoring",
    tagline: "Architectural West African suiting grounded in geometric heritage motifs.",
    heroImageUrl: "/images/editorial/mudcloth-tailoring.jpg",
  },
  {
    id: "col-batik",
    slug: "batik",
    name: "Batik Drape",
    tagline: "Fluid wax-resist textiles designed for sculptural movement.",
    heroImageUrl: "/images/editorial/batik-drape.jpg",
  },
  {
    id: "col-woven",
    slug: "woven",
    name: "Aso-Oke Woven",
    tagline: "Hand-loomed strips translated into crisp modern wardrobing.",
    heroImageUrl: "/images/editorial/woven-shirt.jpg",
  },
];

const COLOR_HEX: Record<string, string> = {
  Burgundy: "#7C031D",
  Blush: "#F9E2EA",
  "Muted Rose": "#B87080",
  "Onyx Black": "#000000",
  Ivory: "#FFFFFF",
};

interface SeedSpec {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  careInstructions: string;
  textile: TextileType;
  categorySlug: string;
  collectionSlug: string;
  priceNgn: number;
  compareAtPriceNgn?: number;
  imagePaths: string[];
  sizes: string[];
  colors: string[];
  stockPattern: number[];
  isFeatured?: boolean;
  isNewArrival?: boolean;
  daysAgo: number;
}

const ADULT_SIZES_FULL = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];
const ADULT_SIZES_EXTENDED = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"];
const YOUTH_SIZES = ["4-6Y", "7-9Y", "10-12Y", "13-15Y"];

const PRODUCT_SPECS: SeedSpec[] = [
  {
    id: "prod-01",
    slug: "abeokuta-adire-belted-wrap-coat",
    title: "Abeokuta Adire Belted Wrap Coat",
    subtitle: "Hand-dyed linen-cotton blend · Signature tie waist",
    description:
      "Cut in a sweeping editorial proportion from artisanal Abeokuta resist-dyed linen-cotton. Features wide architectural lapels, deep welt pockets, and a self-fabric sash that adapts effortlessly across silhouettes.",
    careInstructions: "Dry clean recommended, or cold gentle hand wash separately inside out.",
    textile: "adire",
    categorySlug: "outerwear",
    collectionSlug: "adire",
    priceNgn: 165000,
    compareAtPriceNgn: 185000,
    imagePaths: [
      "/images/editorial/adire-craft.jpg",
      "/images/editorial/hero-campaign.jpg",
      "/images/editorial/kaftan-blush.jpg",
    ],
    sizes: ADULT_SIZES_FULL,
    colors: ["Burgundy", "Blush"],
    stockPattern: [5, 8, 6, 4, 2, 3, 1],
    isFeatured: true,
    isNewArrival: true,
    daysAgo: 2,
  },
  {
    id: "prod-02",
    slug: "bogolan-architectural-blazer-suit",
    title: "Bogolan Architectural Blazer Set",
    subtitle: "Structured mudcloth jacquard · Full two-piece tailoring",
    description:
      "A commanding single-breasted blazer and elongated wide-leg trouser cut from heavyweight geometric mudcloth jacquard in deep burgundy, onyx, and ivory. Tailored with soft internal canvassing for all-day ease.",
    careInstructions: "Specialist dry clean only. Steam lightly on reverse.",
    textile: "mudcloth",
    categorySlug: "tailoring",
    collectionSlug: "mudcloth",
    priceNgn: 245000,
    imagePaths: [
      "/images/editorial/mudcloth-tailoring.jpg",
      "/images/editorial/hero-campaign.jpg",
      "/images/editorial/batik-drape.jpg",
    ],
    sizes: ADULT_SIZES_FULL,
    colors: ["Burgundy", "Onyx Black"],
    stockPattern: [4, 7, 5, 3, 2, 0, 2],
    isFeatured: true,
    isNewArrival: true,
    daysAgo: 3,
  },
  {
    id: "prod-03",
    slug: "zaria-blush-silk-adire-kaftan",
    title: "Zaria Blush Silk Adire Kaftan",
    subtitle: "100% hand-dyed mulberry silk · Fluid floor drape",
    description:
      "Sun-washed blush silk hand-tied and immersed in deep burgundy dye baths by master artisans. Designed with generous batwing sleeves and an unhurried drape that flatters every body and generation.",
    careInstructions: "Dry clean only to preserve hand-dyed silk lustre.",
    textile: "adire",
    categorySlug: "dresses-kaftans",
    collectionSlug: "adire",
    priceNgn: 195000,
    imagePaths: [
      "/images/editorial/kaftan-blush.jpg",
      "/images/editorial/adire-craft.jpg",
      "/images/editorial/evening-dress.jpg",
    ],
    sizes: ADULT_SIZES_EXTENDED,
    colors: ["Blush", "Burgundy", "Muted Rose"],
    stockPattern: [6, 9, 5, 7, 4, 2, 3],
    isFeatured: true,
    isNewArrival: true,
    daysAgo: 1,
  },
  {
    id: "prod-04",
    slug: "osogbo-wax-batik-draped-midi-dress",
    title: "Osogbo Batik Draped Midi Dress",
    subtitle: "Hand-waxed silk twill · Sculpted asymmetrical waist",
    description:
      "Inspired by Osogbo batik masters, this sculpted midi silhouette wraps cleanly across the collarbone and falls into a layered asymmetric skirt. Engineered with a concealed stretch waist lining for effortless comfort.",
    careInstructions: "Gentle dry clean. Cool iron under press cloth.",
    textile: "batik",
    categorySlug: "dresses-kaftans",
    collectionSlug: "batik",
    priceNgn: 178000,
    imagePaths: [
      "/images/editorial/evening-dress.jpg",
      "/images/editorial/kaftan-blush.jpg",
      "/images/editorial/batik-drape.jpg",
    ],
    sizes: ADULT_SIZES_EXTENDED,
    colors: ["Onyx Black", "Burgundy"],
    stockPattern: [3, 6, 4, 2, 5, 3, 1],
    isFeatured: true,
    isNewArrival: true,
    daysAgo: 4,
  },
  {
    id: "prod-05",
    slug: "lekki-batik-relaxed-tunic-set",
    title: "Lekki Batik Relaxed Tunic & Trouser",
    subtitle: "Breathable wax-resist cotton · Studio co-ord",
    description:
      "An asymmetric collarless tunic paired with fluid pleated trousers in organic burgundy-and-ivory resist-dyed cotton. Built for humid Lagos afternoons and evening gallery openings alike.",
    careInstructions: "Cold gentle machine wash separately. Line dry in shade.",
    textile: "batik",
    categorySlug: "shirts-tunics",
    collectionSlug: "batik",
    priceNgn: 138000,
    imagePaths: [
      "/images/editorial/batik-drape.jpg",
      "/images/editorial/woven-shirt.jpg",
      "/images/editorial/mudcloth-tailoring.jpg",
    ],
    sizes: ADULT_SIZES_FULL,
    colors: ["Burgundy", "Ivory"],
    stockPattern: [7, 8, 6, 5, 3, 2, 2],
    isFeatured: true,
    isNewArrival: true,
    daysAgo: 5,
  },
  {
    id: "prod-06",
    slug: "iseyin-aso-oke-camp-overshirt",
    title: "Iseyin Aso-Oke Camp Overshirt",
    subtitle: "Hand-loomed striped cotton · Relaxed boxy cut",
    description:
      "Woven on narrow strip looms in Iseyin and meticulously hand-joined in our Lagos atelier. Styled with a crisp camp collar, concealed corozo buttons, and balanced stripes in burgundy, onyx, and warm ivory.",
    careInstructions: "Hand wash cold or dry clean. Do not tumble dry.",
    textile: "woven",
    categorySlug: "shirts-tunics",
    collectionSlug: "woven",
    priceNgn: 112000,
    imagePaths: [
      "/images/editorial/woven-shirt.jpg",
      "/images/editorial/batik-drape.jpg",
      "/images/editorial/hero-campaign.jpg",
    ],
    sizes: ADULT_SIZES_FULL,
    colors: ["Burgundy", "Onyx Black", "Ivory"],
    stockPattern: [4, 9, 7, 6, 4, 3, 0],
    isFeatured: true,
    isNewArrival: true,
    daysAgo: 6,
  },
  {
    id: "prod-07",
    slug: "eko-heirloom-ivory-adire-trim-coat",
    title: "Eko Ivory Coat with Adire Trim",
    subtitle: "Textured ivory bouclé · Hand-dyed cuff & waist sash",
    description:
      "Clean ivory tailoring accented with deep burgundy Adire lapels, cuffs, and waist belt. Designed as the adult centerpiece of our multi-generational Heritage Family capsule.",
    careInstructions: "Dry clean only.",
    textile: "adire",
    categorySlug: "outerwear",
    collectionSlug: "adire",
    priceNgn: 215000,
    imagePaths: [
      "/images/editorial/youth-family.jpg",
      "/images/editorial/adire-craft.jpg",
      "/images/editorial/hero-campaign.jpg",
    ],
    sizes: ADULT_SIZES_FULL,
    colors: ["Ivory", "Burgundy"],
    stockPattern: [2, 4, 3, 5, 2, 1, 2],
    isFeatured: true,
    isNewArrival: false,
    daysAgo: 9,
  },
  {
    id: "prod-08",
    slug: "eko-youth-adire-trim-blazer-set",
    title: "Eko Youth Adire-Trim Blazer Set",
    subtitle: "Ages 4–15 · Soft breathable cotton-linen suiting",
    description:
      "Tailored for movement and celebration: a crisp ivory blazer with genuine hand-dyed burgundy Adire lapels and mudcloth patch pockets, paired with adjustable-waist straight trousers.",
    careInstructions: "Gentle cold wash or dry clean.",
    textile: "mudcloth",
    categorySlug: "youth-family",
    collectionSlug: "mudcloth",
    priceNgn: 78000,
    imagePaths: [
      "/images/editorial/youth-family.jpg",
      "/images/editorial/mudcloth-tailoring.jpg",
    ],
    sizes: YOUTH_SIZES,
    colors: ["Ivory", "Burgundy"],
    stockPattern: [8, 6, 5, 4],
    isFeatured: true,
    isNewArrival: true,
    daysAgo: 7,
  },
  {
    id: "prod-09",
    slug: "kano-panelled-heritage-jacket",
    title: "Kano Panelled Heritage Jacket",
    subtitle: "Color-blocked linen, adire & blush silk panels",
    description:
      "An architectural tailored jacket juxtaposing raw ivory linen with burgundy and muted-rose Adire panels. Half-lined in breathable cotton voile for effortless layering across climates.",
    careInstructions: "Dry clean only.",
    textile: "adire",
    categorySlug: "tailoring",
    collectionSlug: "adire",
    priceNgn: 188000,
    imagePaths: [
      "/images/editorial/hero-campaign.jpg",
      "/images/editorial/adire-craft.jpg",
      "/images/editorial/mudcloth-tailoring.jpg",
    ],
    sizes: ADULT_SIZES_FULL,
    colors: ["Ivory", "Burgundy", "Blush"],
    stockPattern: [3, 5, 4, 2, 1, 2, 1],
    isFeatured: false,
    isNewArrival: true,
    daysAgo: 8,
  },
  {
    id: "prod-10",
    slug: "benin-sculpted-shoulder-column-gown",
    title: "Benin Sculpted Column Gown",
    subtitle: "Origami-pleated shoulder · Mudcloth & adire splice",
    description:
      "Draped directly on the form with sculptural folded shoulders and a diagonal sweep of burgundy Adire over onyx mudcloth. Designed to command evening occasions across every age.",
    careInstructions: "Specialist dry clean only.",
    textile: "mudcloth",
    categorySlug: "dresses-kaftans",
    collectionSlug: "mudcloth",
    priceNgn: 285000,
    imagePaths: [
      "/images/editorial/hero-campaign.jpg",
      "/images/editorial/evening-dress.jpg",
      "/images/editorial/kaftan-blush.jpg",
    ],
    sizes: ADULT_SIZES_EXTENDED,
    colors: ["Burgundy", "Onyx Black", "Blush"],
    stockPattern: [2, 3, 2, 1, 2, 1, 1],
    isFeatured: true,
    isNewArrival: false,
    daysAgo: 12,
  },
  {
    id: "prod-11",
    slug: "ibadan-wide-leg-mudcloth-trouser",
    title: "Ibadan Wide-Leg Mudcloth Trouser",
    subtitle: "High-waisted tailored drape · Deep side pockets",
    description:
      "Elongating wide-leg trousers woven with vertical mudcloth bands in burgundy, black, and ivory. Finished with double front pleats and discreet interior waist adjusters.",
    careInstructions: "Dry clean or cold hand wash.",
    textile: "mudcloth",
    categorySlug: "trousers-skirts",
    collectionSlug: "mudcloth",
    priceNgn: 108000,
    imagePaths: [
      "/images/editorial/mudcloth-tailoring.jpg",
      "/images/editorial/woven-shirt.jpg",
    ],
    sizes: ADULT_SIZES_FULL,
    colors: ["Burgundy", "Onyx Black"],
    stockPattern: [6, 9, 8, 5, 4, 2, 3],
    isFeatured: false,
    isNewArrival: false,
    daysAgo: 15,
  },
  {
    id: "prod-12",
    slug: "calabar-pleated-batik-trouser",
    title: "Calabar Pleated Batik Trouser",
    subtitle: "Relaxed full-length leg · Hand-waxed organic cotton",
    description:
      "Fluid wide-cut trousers crafted from lightweight wax-resist Batik cotton. Pairs effortlessly with our Lekki Tunic or crisp gallery-white shirting.",
    careInstructions: "Cold gentle machine wash separately.",
    textile: "batik",
    categorySlug: "trousers-skirts",
    collectionSlug: "batik",
    priceNgn: 86000,
    imagePaths: [
      "/images/editorial/batik-drape.jpg",
      "/images/editorial/evening-dress.jpg",
    ],
    sizes: ADULT_SIZES_EXTENDED,
    colors: ["Burgundy", "Onyx Black"],
    stockPattern: [5, 7, 6, 4, 5, 3, 2],
    isFeatured: false,
    isNewArrival: false,
    daysAgo: 16,
  },
  {
    id: "prod-13",
    slug: "enugu-blush-adire-atelier-shirt",
    title: "Enugu Blush Adire Atelier Shirt",
    subtitle: "Relaxed dropped shoulder · Hidden placket",
    description:
      "A refined everyday button-down in soft blush cotton marked with subtle hand-tied burgundy sunburst motifs. Cut with generous sleeve volume and mother-of-pearl buttons.",
    careInstructions: "Cold hand wash separately. Steam while damp.",
    textile: "adire",
    categorySlug: "shirts-tunics",
    collectionSlug: "adire",
    priceNgn: 84000,
    imagePaths: [
      "/images/editorial/kaftan-blush.jpg",
      "/images/editorial/adire-craft.jpg",
    ],
    sizes: ADULT_SIZES_FULL,
    colors: ["Blush", "Muted Rose"],
    stockPattern: [9, 12, 10, 7, 6, 4, 2],
    isFeatured: false,
    isNewArrival: true,
    daysAgo: 10,
  },
  {
    id: "prod-14",
    slug: "akure-aso-oke-tailored-trouser",
    title: "Akure Tailored Onyx Trouser",
    subtitle: "Crisp cotton-wool blend · Aso-Oke interior waistband",
    description:
      "Gallery-black double-pleated trousers finished with an interior burgundy-and-ivory Aso-Oke waistband facing. Designed as the grounding anchor for patterned outerwear and overshirts.",
    careInstructions: "Dry clean only.",
    textile: "woven",
    categorySlug: "trousers-skirts",
    collectionSlug: "woven",
    priceNgn: 92000,
    imagePaths: [
      "/images/editorial/woven-shirt.jpg",
      "/images/editorial/mudcloth-tailoring.jpg",
    ],
    sizes: ADULT_SIZES_FULL,
    colors: ["Onyx Black"],
    stockPattern: [8, 10, 9, 8, 5, 4, 3],
    isFeatured: false,
    isNewArrival: false,
    daysAgo: 18,
  },
  {
    id: "prod-15",
    slug: "abuja-batik-wrap-midi-skirt",
    title: "Abuja Batik Wrap Midi Skirt",
    subtitle: "Adjustable wrap tie · Draped asymmetric hem",
    description:
      "A sculpted wrap midi skirt in burgundy-and-onyx wax-resist silk twill that adjusts smoothly through two full sizes via internal buttoning and a wide waist ribbon.",
    careInstructions: "Dry clean recommended.",
    textile: "batik",
    categorySlug: "trousers-skirts",
    collectionSlug: "batik",
    priceNgn: 94000,
    imagePaths: [
      "/images/editorial/evening-dress.jpg",
      "/images/editorial/batik-drape.jpg",
    ],
    sizes: ADULT_SIZES_EXTENDED,
    colors: ["Onyx Black", "Burgundy"],
    stockPattern: [4, 7, 5, 3, 2, 1, 2],
    isFeatured: false,
    isNewArrival: false,
    daysAgo: 19,
  },
  {
    id: "prod-16",
    slug: "ife-longline-adire-duster",
    title: "Ife Longline Adire Duster",
    subtitle: "Unlined breathable silk-linen · Open front",
    description:
      "An effortless ankle-grazing duster coat dyed in tonal burgundy and muted rose. Layer over monochrome ivory sets, denim, or evening dresses.",
    careInstructions: "Hand wash cold or dry clean.",
    textile: "adire",
    categorySlug: "outerwear",
    collectionSlug: "adire",
    priceNgn: 148000,
    imagePaths: [
      "/images/editorial/adire-craft.jpg",
      "/images/editorial/kaftan-blush.jpg",
    ],
    sizes: ADULT_SIZES_EXTENDED,
    colors: ["Burgundy", "Muted Rose"],
    stockPattern: [3, 5, 4, 3, 2, 2, 1],
    isFeatured: false,
    isNewArrival: false,
    daysAgo: 21,
  },
  {
    id: "prod-17",
    slug: "jos-youth-adire-celebration-kaftan",
    title: "Jos Youth Adire Celebration Kaftan",
    subtitle: "Ages 4–15 · Soft breathable cotton voile",
    description:
      "Featherlight hand-dyed blush and burgundy Adire kaftan cut with extra room for play and family celebrations. Soft French seams inside prevent irritation on sensitive skin.",
    careInstructions: "Cold gentle machine wash separately.",
    textile: "adire",
    categorySlug: "youth-family",
    collectionSlug: "adire",
    priceNgn: 48000,
    imagePaths: [
      "/images/editorial/youth-family.jpg",
      "/images/editorial/kaftan-blush.jpg",
    ],
    sizes: YOUTH_SIZES,
    colors: ["Blush", "Burgundy"],
    stockPattern: [10, 9, 7, 5],
    isFeatured: false,
    isNewArrival: true,
    daysAgo: 11,
  },
  {
    id: "prod-18",
    slug: "kaduna-youth-batik-resort-set",
    title: "Kaduna Youth Batik Resort Set",
    subtitle: "Ages 4–15 · Short-sleeve tunic & elastic trouser",
    description:
      "Two-piece breathable Batik cotton set scaled directly from our adult Lekki silhouette so siblings, parents, and grandparents can coordinate effortlessly.",
    careInstructions: "Cold gentle wash. Line dry.",
    textile: "batik",
    categorySlug: "youth-family",
    collectionSlug: "batik",
    priceNgn: 54000,
    imagePaths: [
      "/images/editorial/batik-drape.jpg",
      "/images/editorial/youth-family.jpg",
    ],
    sizes: YOUTH_SIZES,
    colors: ["Burgundy", "Ivory"],
    stockPattern: [6, 5, 4, 2],
    isFeatured: false,
    isNewArrival: false,
    daysAgo: 22,
  },
  {
    id: "prod-19",
    slug: "owerri-aso-oke-structured-chore-jacket",
    title: "Owerri Aso-Oke Chore Jacket",
    subtitle: "Heavyweight hand-loomed cotton · Patch pockets",
    description:
      "A boxy unlined utility jacket cut from dense burgundy, black, and ivory hand-loomed Aso-Oke. Softens gracefully with every wear while keeping its sculptural shoulder line.",
    careInstructions: "Dry clean or cold hand wash.",
    textile: "woven",
    categorySlug: "outerwear",
    collectionSlug: "woven",
    priceNgn: 156000,
    imagePaths: [
      "/images/editorial/woven-shirt.jpg",
      "/images/editorial/hero-campaign.jpg",
    ],
    sizes: ADULT_SIZES_FULL,
    colors: ["Burgundy", "Onyx Black"],
    stockPattern: [3, 4, 6, 4, 2, 1, 1],
    isFeatured: false,
    isNewArrival: false,
    daysAgo: 24,
  },
  {
    id: "prod-20",
    slug: "sokoto-mudcloth-cropped-atelier-jacket",
    title: "Sokoto Mudcloth Cropped Jacket",
    subtitle: "Boxy architectural fit · Clean concealed snaps",
    description:
      "A cropped tailored jacket showcasing crisp geometric mudcloth patterning in burgundy and onyx. Pairs seamlessly over high-waisted trousers or flowing silk kaftans.",
    careInstructions: "Dry clean only.",
    textile: "mudcloth",
    categorySlug: "tailoring",
    collectionSlug: "mudcloth",
    priceNgn: 142000,
    imagePaths: [
      "/images/editorial/mudcloth-tailoring.jpg",
      "/images/editorial/adire-craft.jpg",
    ],
    sizes: ADULT_SIZES_FULL,
    colors: ["Burgundy", "Onyx Black"],
    stockPattern: [2, 3, 2, 1, 1, 0, 0],
    isFeatured: false,
    isNewArrival: false,
    daysAgo: 26,
  },
  {
    id: "prod-21",
    slug: "ikoyi-muted-rose-silk-slip-kaftan",
    title: "Ikoyi Muted Rose Silk Kaftan",
    subtitle: "Bias-cut matte silk · Subtle resist hem border",
    description:
      "Minimalist bias-draped evening kaftan finished with a hand-dyed burgundy Adire border along the hem and sleeves. Effortlessly fluid from size XS through 4XL.",
    careInstructions: "Dry clean only.",
    textile: "adire",
    categorySlug: "dresses-kaftans",
    collectionSlug: "adire",
    priceNgn: 172000,
    imagePaths: [
      "/images/editorial/kaftan-blush.jpg",
      "/images/editorial/evening-dress.jpg",
    ],
    sizes: ADULT_SIZES_EXTENDED,
    colors: ["Muted Rose", "Blush"],
    stockPattern: [4, 6, 5, 3, 3, 2, 2],
    isFeatured: false,
    isNewArrival: false,
    daysAgo: 27,
  },
  {
    id: "prod-22",
    slug: "lagos-island-batik-mandarin-tunic",
    title: "Lagos Island Batik Mandarin Tunic",
    subtitle: "Stand collar · Crisp everyday resist-dyed cotton",
    description:
      "An elevated stand-collar tunic in burgundy and ivory hand-waxed Batik cotton with side hem vents for easy movement.",
    careInstructions: "Cold gentle wash separately.",
    textile: "batik",
    categorySlug: "shirts-tunics",
    collectionSlug: "batik",
    priceNgn: 74000,
    imagePaths: [
      "/images/editorial/batik-drape.jpg",
      "/images/editorial/woven-shirt.jpg",
    ],
    sizes: ADULT_SIZES_FULL,
    colors: ["Burgundy", "Ivory"],
    stockPattern: [7, 8, 9, 6, 5, 3, 2],
    isFeatured: false,
    isNewArrival: false,
    daysAgo: 29,
  },
  {
    id: "prod-23",
    slug: "port-harcourt-youth-woven-overshirt",
    title: "Port Harcourt Youth Woven Overshirt",
    subtitle: "Ages 4–15 · Softened cotton Aso-Oke strip weave",
    description:
      "Soft-washed hand-loomed Aso-Oke overshirt made specifically for younger wearers—durable, breathable, and coordinated with our adult Iseyin Overshirt.",
    careInstructions: "Cold hand wash or gentle cycle.",
    textile: "woven",
    categorySlug: "youth-family",
    collectionSlug: "woven",
    priceNgn: 46000,
    imagePaths: [
      "/images/editorial/woven-shirt.jpg",
      "/images/editorial/youth-family.jpg",
    ],
    sizes: YOUTH_SIZES,
    colors: ["Burgundy", "Ivory"],
    stockPattern: [5, 7, 4, 3],
    isFeatured: false,
    isNewArrival: false,
    daysAgo: 31,
  },
  {
    id: "prod-24",
    slug: "archive-ebony-batik-opera-coat",
    title: "Archive Batik Opera Coat",
    subtitle: "Numbered limited edition · Currently awaiting restock",
    description:
      "A floor-length hand-waxed silk opera coat produced in a numbered edition of 15 pieces. Join our atelier inquiry list or save to your wishlist for the next dye-house release.",
    careInstructions: "Specialist dry clean only.",
    textile: "batik",
    categorySlug: "outerwear",
    collectionSlug: "batik",
    priceNgn: 268000,
    imagePaths: [
      "/images/editorial/evening-dress.jpg",
      "/images/editorial/adire-craft.jpg",
    ],
    sizes: ADULT_SIZES_FULL,
    colors: ["Onyx Black", "Burgundy"],
    stockPattern: [0, 0, 0, 0, 0, 0, 0],
    isFeatured: false,
    isNewArrival: false,
    daysAgo: 35,
  },
];

function buildProduct(spec: SeedSpec): Product {
  const images: ProductImage[] = spec.imagePaths.map((url, idx) => ({
    id: `${spec.id}-img-${idx + 1}`,
    url,
    alt: `${spec.title} — editorial view ${idx + 1}`,
    blurDataUrl: BLUSH_BLUR_DATA_URL,
    isPrimary: idx === 0,
  }));

  const colors = spec.colors.map((name) => ({
    name,
    hex: COLOR_HEX[name] ?? "#7C031D",
  }));

  const variants: ProductVariant[] = [];
  spec.colors.forEach((colorName, colorIdx) => {
    spec.sizes.forEach((size, sizeIdx) => {
      const baseStock = spec.stockPattern[sizeIdx % spec.stockPattern.length] ?? 0;
      const adjustedStock =
        baseStock === 0 ? 0 : Math.max(0, baseStock - colorIdx);
      variants.push({
        id: `${spec.id}-${size.toLowerCase()}-${colorName.toLowerCase().replace(/\s+/g, "-")}`,
        productId: spec.id,
        size,
        color: colorName,
        colorHex: COLOR_HEX[colorName] ?? "#7C031D",
        sku: `AFR-${spec.id.slice(-2)}-${size.replace(/\s+/g, "")}-${colorName.slice(0, 3).toUpperCase()}`,
        stock: adjustedStock,
      });
    });
  });

  const createdDate = new Date(
    Date.UTC(2026, 11, 16 - spec.daysAgo, 10, 0, 0)
  ).toISOString();

  return {
    id: spec.id,
    slug: spec.slug,
    title: spec.title,
    subtitle: spec.subtitle,
    description: spec.description,
    careInstructions: spec.careInstructions,
    textile: spec.textile,
    categorySlug: spec.categorySlug,
    collectionSlug: spec.collectionSlug,
    priceNgn: spec.priceNgn,
    compareAtPriceNgn: spec.compareAtPriceNgn,
    images,
    variants,
    sizes: spec.sizes,
    colors,
    isFeatured: Boolean(spec.isFeatured),
    isNewArrival: Boolean(spec.isNewArrival),
    isHidden: false,
    createdAt: createdDate,
  };
}

export const SEED_PRODUCTS: Product[] = PRODUCT_SPECS.map(buildProduct);
