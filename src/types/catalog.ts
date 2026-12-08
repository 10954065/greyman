/**
 * Catalogue domain model.
 *
 * Prices are stored in the smallest currency unit (pesewas for GHS) so that
 * arithmetic stays in integers and matches what payment providers expect.
 */

export type CategorySlug = "footwear" | "apparel" | "signature";

export type Currency = "GHS";

export type SizeSystem = "eu-footwear" | "apparel" | "waist";

export interface ImageAsset {
  /** Path under /public, e.g. /images/brand/aura-hero.jpg */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Where the image came from, kept for rights tracking. */
  source: "greyman-instagram" | "demo-placeholder";
  /** Ties a gallery image to one colourway. Omit for shared imagery. */
  colorId?: string;
}

export interface ColorOption {
  id: string;
  name: string;
  /** Swatch fill used by the colour indicator. */
  swatch: string;
}

export interface Product {
  slug: string;
  name: string;
  /** Short line under the name, e.g. "Leather slide". */
  descriptor: string;
  category: CategorySlug;
  collection: string;
  /** Price in minor units (pesewas). DEMO value, see `isDemo`. */
  price: number;
  currency: Currency;
  description: string;
  details: string[];
  care: string[];
  colors: ColorOption[];
  /** How sizes are expressed, used to group size filters and pick the guide. */
  sizeSystem: SizeSystem;
  sizes: string[];
  /** Sizes currently unavailable. DEMO inventory. */
  soldOutSizes: string[];
  images: ImageAsset[];
  /** Short factual edition note taken from the brand, e.g. "Limited edition". */
  note?: string;
  featured: boolean;
  /** Higher sorts first under "Featured". */
  rank: number;
  /** ISO date used for "Newest" sorting. */
  releasedAt: string;
  /**
   * True while price, sizes, stock and colourways are illustrative.
   * Every product in this preview is demo data until Greyman supplies the
   * real catalogue.
   */
  isDemo: true;
}

/**
 * An editorial collection. Each maps to one shop category so the campaign
 * pages and the filterable shop stay in sync.
 */
export interface Collection {
  slug: string;
  name: string;
  category: CategorySlug;
  /** Category label used in navigation and filters, e.g. "Footwear". */
  categoryLabel: string;
  eyebrow: string;
  statement: string;
  story: string[];
  image: ImageAsset;
  /** Optional second frame used on the collection page. */
  detailImage?: ImageAsset;
}
