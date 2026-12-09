import type { CategorySlug, ColorOption, Product, SizeSystem } from "@/types/catalog";

/**
 * Filter options derived from the catalogue itself, so adding a product or a
 * colourway automatically updates the shop filters.
 */

export interface SizeGroup {
  system: SizeSystem;
  label: string;
  sizes: string[];
}

export interface PriceRange {
  id: string;
  label: string;
  /** Minor units, inclusive, or null for open-ended. */
  min: number | null;
  max: number | null;
}

const SIZE_GROUP_LABELS: Record<SizeSystem, string> = {
  "eu-footwear": "Footwear · EU",
  apparel: "Apparel",
  waist: "Trousers · waist",
};

const SIZE_GROUP_ORDER: readonly SizeSystem[] = ["eu-footwear", "apparel", "waist"];

export const PRICE_RANGES: readonly PriceRange[] = [
  { id: "under-600", label: "Under GH₵600", min: null, max: 60_000 },
  { id: "600-1200", label: "GH₵600 to GH₵1,200", min: 60_000, max: 120_000 },
  { id: "over-1200", label: "Over GH₵1,200", min: 120_000, max: null },
];

export function getSizeGroups(products: readonly Product[]): SizeGroup[] {
  return SIZE_GROUP_ORDER.map((system) => {
    const sizes = products
      .filter((product) => product.sizeSystem === system)
      .flatMap((product) => product.sizes);
    return { system, label: SIZE_GROUP_LABELS[system], sizes: [...new Set(sizes)] };
  }).filter((group) => group.sizes.length > 0);
}

export function getColorOptions(products: readonly Product[]): ColorOption[] {
  const byId = new Map<string, ColorOption>();
  for (const product of products) {
    for (const color of product.colors) {
      if (!byId.has(color.id)) byId.set(color.id, color);
    }
  }
  return [...byId.values()];
}

export function countByCategory(products: readonly Product[]): Record<CategorySlug, number> {
  return products.reduce<Record<CategorySlug, number>>(
    (counts, product) => ({ ...counts, [product.category]: counts[product.category] + product.colors.length }),
    { footwear: 0, apparel: 0, signature: 0 },
  );
}

/** Finds the preset matching the current min/max, if any. */
export function matchPriceRange(min: number | null, max: number | null): PriceRange | undefined {
  return PRICE_RANGES.find((range) => range.min === min && range.max === max);
}
