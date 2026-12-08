import type { Product } from "@/types/catalog";

import { images } from "./images";

/**
 * DEMO CATALOGUE.
 *
 * Product names, imagery and design details come from GREYMAN's own posts.
 * Prices, sizes, stock levels and colour names are ILLUSTRATIVE placeholders
 * for this concept preview and must be replaced with Greyman's real
 * catalogue before launch. Prices are in pesewas (GH₵ 1 = 100).
 */

const FOOTWEAR_SIZES = ["39", "40", "41", "42", "43", "44", "45", "46"];
const APPAREL_SIZES = ["S", "M", "L", "XL", "XXL"];
const WAIST_SIZES = ["28", "30", "32", "34", "36", "38"];

const LEATHER_CARE = [
  "Keep away from water and oils.",
  "Spot clean gently with a soft, dry cloth or brush.",
  "Allow to air dry naturally, away from direct heat.",
  "Store in the dust bag when not worn.",
];

const GARMENT_CARE = ["Follow the care label inside the garment.", "Store folded, away from direct sunlight."];

export const products: readonly Product[] = [
  {
    slug: "aura-slide",
    name: "Aura",
    descriptor: "Cross-strap leather slide",
    category: "footwear",
    collection: "Aura",
    price: 145_000,
    currency: "GHS",
    description:
      "Drawn first in the scrapbook and refined until only the essential remained. Two layered leather straps cross over an open footbed: a slide that is quietly architectural, made to be lived in.",
    details: [
      "Layered cross-strap leather upper",
      "From ideation and colour matching to cutting, glueing and assembly, made by hand",
      "Hand-signed GREYMAN script on the footbed",
      "Designed in Accra, 5.55° N, 0.20° W",
    ],
    care: LEATHER_CARE,
    colors: [
      { id: "cognac", name: "Cognac", swatch: "#8a5a2e" },
      { id: "stone", name: "Stone", swatch: "#a8a7a2" },
    ],
    sizeSystem: "eu-footwear",
    sizes: FOOTWEAR_SIZES,
    soldOutSizes: ["46"],
    images: [images.auraCognacFront, images.auraCognacAngle, images.auraStoneFront, images.scrapbookPencil],
    featured: true,
    rank: 100,
    releasedAt: "2026-10-24",
    isDemo: true,
  },
  {
    slug: "signature-script-tee",
    name: "Signature Script Tee",
    descriptor: "Hand-drawn script logo tee",
    category: "apparel",
    collection: "Essentials",
    price: 55_000,
    currency: "GHS",
    description:
      "The hand-drawn GREYMAN signature, placed quietly at the chest. A tee made to be worn often and noticed slowly.",
    details: [
      "Hand-drawn GREYMAN script at the chest",
      "Clean crew neckline",
      "Designed in Accra, 5.55° N, 0.20° W",
    ],
    care: GARMENT_CARE,
    colors: [
      { id: "white", name: "White", swatch: "#f4f2ec" },
      { id: "black", name: "Black", swatch: "#151515" },
    ],
    sizeSystem: "apparel",
    sizes: APPAREL_SIZES,
    soldOutSizes: ["XXL"],
    images: [
      images.scriptTeeWhitePortrait,
      images.scriptTeeWhiteDetail,
      images.scriptTeeBlackGallery,
      images.scriptTeeBlackSmile,
    ],
    featured: true,
    rank: 90,
    releasedAt: "2026-10-04",
    isDemo: true,
  },
  {
    slug: "creme-de-la-creme-tee",
    name: "Crème de la Crème Tee",
    descriptor: "Owners' Club tee",
    category: "signature",
    collection: "Crème de la Crème",
    price: 65_000,
    currency: "GHS",
    note: "Limited edition",
    description:
      "The best of the best. Made not to say we were, but to create with a standard in mind. Crème de la Crème was never meant to be about perfection; it was about aspiration.",
    details: [
      "Back print: Crème De La Crème, Owners' Club, Limited Edition",
      "Accra coordinates set beneath the script",
      "Designed in Accra, 5.55° N, 0.20° W",
    ],
    care: GARMENT_CARE,
    colors: [{ id: "cream", name: "Cream", swatch: "#efe8d8" }],
    sizeSystem: "apparel",
    sizes: APPAREL_SIZES,
    soldOutSizes: ["S"],
    images: [images.cremeOwnersClubBack],
    featured: true,
    rank: 95,
    releasedAt: "2026-10-09",
    isDemo: true,
  },
  {
    slug: "side-adjuster-trouser",
    name: "Side-Adjuster Trouser",
    descriptor: "High-waisted ivory trouser",
    category: "apparel",
    collection: "Essentials",
    price: 120_000,
    currency: "GHS",
    description:
      "A high, clean waist with double buttons and side adjusters in place of belt loops. Tailoring that holds its line without asking for attention.",
    details: [
      "High waistband with double-button closure",
      "Side adjusters in place of belt loops",
      "Pressed front pleat",
      "Textured ivory weave",
    ],
    care: GARMENT_CARE,
    colors: [{ id: "ivory", name: "Ivory", swatch: "#ebe4cf" }],
    sizeSystem: "waist",
    sizes: WAIST_SIZES,
    soldOutSizes: ["38"],
    images: [images.trouserIvoryPortrait, images.trouserIvoryWaistband],
    featured: true,
    rank: 85,
    releasedAt: "2026-06-07",
    isDemo: true,
  },
];
