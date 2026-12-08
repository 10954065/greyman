import type { Collection } from "@/types/catalog";

import { images } from "./images";

/**
 * Editorial collections. Copy is drawn from GREYMAN's own captions.
 */
export const collections: readonly Collection[] = [
  {
    slug: "aura",
    name: "Aura",
    category: "footwear",
    categoryLabel: "Footwear",
    eyebrow: "Footwear",
    statement: "From scrapbook to leather.",
    story: [
      "Not everything drawn deserves to be made. The sketch process removes excess and weak ideas; what remains is intentional, measured, and ready to exist in leather.",
      "From ideation and colour matching, to leather sourcing, cutting, glueing and putting every piece together, the Aura is the sum of hours unseen.",
    ],
    image: images.auraCognacAngle,
    detailImage: images.scrapbookStudies,
  },
  {
    slug: "essentials",
    name: "Essentials",
    category: "apparel",
    categoryLabel: "Apparel",
    eyebrow: "Apparel",
    statement: "Worn often. Noticed slowly.",
    story: [
      "The best pieces carry something beyond their form: the thought, the craft and the intention behind them.",
      "A signature drawn by hand. Tailoring that holds its line. Clothing that brings character to a room and a story that only grows with time.",
    ],
    image: images.scriptTeeBlackGallery,
    detailImage: images.trouserIvoryPortrait,
  },
  {
    slug: "creme-de-la-creme",
    name: "Crème de la Crème",
    category: "signature",
    categoryLabel: "Signature",
    eyebrow: "Signature · Owners' Club",
    statement: "The best of the best.",
    story: [
      "We made this not because we wanted to say we were, but because we wanted to create with a standard in mind. An African excellence.",
      "Crème de la Crème was never meant to be about perfection. It was about aspiration.",
    ],
    image: images.cremeOwnersClubBack,
    detailImage: images.windowPlaces,
  },
];
