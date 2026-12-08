import { describe, expect, it } from "vitest";

import {
  PRICE_RANGES,
  countByCategory,
  getColorOptions,
  getSizeGroups,
  matchPriceRange,
} from "@/lib/catalog/facets";
import { getProducts } from "@/lib/catalog/repository";

const products = getProducts();

describe("facets", () => {
  it("groups sizes by system in a stable order without duplicates", () => {
    const groups = getSizeGroups(products);
    expect(groups.map((group) => group.system)).toEqual(["eu-footwear", "apparel", "waist"]);
    for (const group of groups) {
      expect(new Set(group.sizes).size).toBe(group.sizes.length);
    }
    expect(groups[0].sizes).toContain("42");
  });

  it("omits size groups with no products", () => {
    const footwearOnly = products.filter((product) => product.category === "footwear");
    expect(getSizeGroups(footwearOnly).map((group) => group.system)).toEqual(["eu-footwear"]);
  });

  it("lists each colour once", () => {
    const ids = getColorOptions(products).map((color) => color.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toContain("stone");
  });

  it("counts colourway listings per category", () => {
    const counts = countByCategory(products);
    expect(counts.footwear).toBe(2);
    expect(counts.footwear + counts.apparel + counts.signature).toBe(
      products.reduce((sum, product) => sum + product.colors.length, 0),
    );
  });

  it("matches only exact price presets", () => {
    const first = PRICE_RANGES[0];
    expect(matchPriceRange(first.min, first.max)?.id).toBe(first.id);
    expect(matchPriceRange(1, 2)).toBeUndefined();
  });
});
