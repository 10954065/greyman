/**
 * Site-wide brand constants, navigation and footer structure.
 */

export const site = {
  name: "GREYMAN",
  legalName: "GREYMAN Luxury",
  tagline: "The new luxury.",
  description:
    "GREYMAN is a vision of African excellence from Accra: leather slides and refined apparel, made slowly, made imperfectly, made by a human.",
  coordinates: "5.55° N, 0.20° W",
  origin: "Accra → World",
  instagram: "https://www.instagram.com/greymanluxury/",
  instagramHandle: "@greymanluxury",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  announcement: "GREYMAN LUXURY · THE NEW LUXURY",
  // Static so pages stay fully prerenderable (no request-time clock reads).
  copyrightYear: 2026,
  manifesto: ["Made slowly.", "Made imperfectly.", "Made by a human.", "The new luxury."],
} as const;

export interface NavLink {
  label: string;
  href: string;
}

export const primaryNav: readonly NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Philosophy", href: "/philosophy" },
];

export const footerGroups: readonly { title: string; links: readonly NavLink[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "All pieces", href: "/shop" },
      { label: "Footwear", href: "/shop?category=footwear" },
      { label: "Apparel", href: "/shop?category=apparel" },
      { label: "Signature", href: "/shop?category=signature" },
    ],
  },
  {
    title: "House",
    links: [
      { label: "Collections", href: "/collections" },
      { label: "Our philosophy", href: "/philosophy" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Client care",
    links: [
      { label: "Shipping", href: "/shipping" },
      { label: "Returns", href: "/returns" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];
