import { describe, expect, it } from "vitest";

import {
  DEFAULT_QUERY,
  applyCatalogQuery,
  countActiveFilters,
  isProductAvailable,
  parseCatalogQuery,
  serializeCatalogQuery,
} from "@/lib/catalog/query";
import {
  getCollection,
  getCollectionForCategory,
  getFeaturedProducts,
  getProduct,
  getProducts,
  getRelatedProducts,
  imagesForColor,
  productHref,
  resolveColor,
  toListings,
} from "@/lib/catalog/repository";

const all = getProducts();

describe("parseCatalogQuery", () => {
  it("falls back to defaults for empty params", () => {
    expect(parseCatalogQuery(new URLSearchParams())).toEqual(DEFAULT_QUERY);
  });

  it("parses every supported filter", () => {
    const query = parseCatalogQuery(
      new URLSearchParams("category=footwear&size=42,43&color=cognac&min=500&max=2000&available=1&q=aura&sort=price-asc"),
    );
    expect(query).toEqual({
      category: "footwear",
      sizes: ["42", "43"],
      colors: ["cognac"],
      minPrice: 50_000,
      maxPrice: 200_000,
      inStockOnly: true,
      search: "aura",
      sort: "price-asc",
    });
  });

  it("rejects unknown categories, sorts and invalid prices", () => {
    const query = parseCatalogQuery(new URLSearchParams("category=hats&sort=random&min=-5&max=abc"));
    expect(query.category).toBeNull();
    expect(query.sort).toBe("featured");
    expect(query.minPrice).toBeNull();
    expect(query.maxPrice).toBeNull();
  });

  it("truncates overly long search input", () => {
    const query = parseCatalogQuery(new URLSearchParams(`q=${"a".repeat(500)}`));
    expect(query.search.length).toBe(80);
  });
});

describe("serializeCatalogQuery", () => {
  it("round-trips through parse", () => {
    const original = parseCatalogQuery(new URLSearchParams("category=apparel&size=M&color=black&min=100&sort=newest"));
    expect(parseCatalogQuery(serializeCatalogQuery(original))).toEqual(original);
  });

  it("omits defaults for clean URLs", () => {
    expect(serializeCatalogQuery(DEFAULT_QUERY).toString()).toBe("");
  });
});

describe("applyCatalogQuery", () => {
  it("filters by category", () => {
    const result = applyCatalogQuery(all, { ...DEFAULT_QUERY, category: "footwear" });
    expect(result.every((product) => product.category === "footwear")).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it("excludes products whose requested size is sold out", () => {
    const result = applyCatalogQuery(all, { ...DEFAULT_QUERY, sizes: ["46"] });
    expect(result.find((product) => product.slug === "aura-slide")).toBeUndefined();
  });

  it("filters by colour and price range", () => {
    const byColor = applyCatalogQuery(all, { ...DEFAULT_QUERY, colors: ["stone"] });
    expect(byColor.map((product) => product.slug)).toEqual(["aura-slide"]);

    const cheap = applyCatalogQuery(all, { ...DEFAULT_QUERY, maxPrice: 60_000 });
    expect(cheap.every((product) => product.price <= 60_000)).toBe(true);

    const expensive = applyCatalogQuery(all, { ...DEFAULT_QUERY, minPrice: 100_000 });
    expect(expensive.every((product) => product.price >= 100_000)).toBe(true);
  });

  it("matches multi-word search across name, descriptor and collection", () => {
    expect(applyCatalogQuery(all, { ...DEFAULT_QUERY, search: "leather slide" }).map((p) => p.slug)).toEqual([
      "aura-slide",
    ]);
    expect(applyCatalogQuery(all, { ...DEFAULT_QUERY, search: "nothing-matches" })).toEqual([]);
  });

  it("sorts by price and recency without mutating the source", () => {
    const before = all.map((product) => product.slug);
    const asc = applyCatalogQuery(all, { ...DEFAULT_QUERY, sort: "price-asc" }).map((p) => p.price);
    const desc = applyCatalogQuery(all, { ...DEFAULT_QUERY, sort: "price-desc" }).map((p) => p.price);
    const newest = applyCatalogQuery(all, { ...DEFAULT_QUERY, sort: "newest" }).map((p) => p.releasedAt);
    expect(asc).toEqual([...asc].sort((a, b) => a - b));
    expect(desc).toEqual([...desc].sort((a, b) => b - a));
    expect(newest).toEqual([...newest].sort().reverse());
    expect(all.map((product) => product.slug)).toEqual(before);
  });

  it("keeps only available products when requested", () => {
    const result = applyCatalogQuery(all, { ...DEFAULT_QUERY, inStockOnly: true });
    expect(result.every(isProductAvailable)).toBe(true);
  });
});

describe("countActiveFilters", () => {
  it("counts each active filter once", () => {
    expect(countActiveFilters(DEFAULT_QUERY)).toBe(0);
    expect(
      countActiveFilters({
        ...DEFAULT_QUERY,
        category: "apparel",
        sizes: ["M", "L"],
        colors: ["black"],
        minPrice: 1,
        maxPrice: 2,
        inStockOnly: true,
      }),
    ).toBe(6);
  });
});

describe("repository", () => {
  it("finds products and collections by slug", () => {
    expect(getProduct("aura-slide")?.name).toBe("Aura");
    expect(getProduct("missing")).toBeUndefined();
    expect(getCollection("aura")?.category).toBe("footwear");
    expect(getCollection("missing")).toBeUndefined();
    expect(getCollectionForCategory("signature")?.slug).toBe("creme-de-la-creme");
  });

  it("orders featured products by rank", () => {
    const ranks = getFeaturedProducts().map((product) => product.rank);
    expect(ranks).toEqual([...ranks].sort((a, b) => b - a));
  });

  it("returns related products excluding the current one, same category first", () => {
    const tee = getProduct("signature-script-tee");
    if (!tee) throw new Error("fixture missing");
    const related = getRelatedProducts(tee, 3);
    expect(related).toHaveLength(3);
    expect(related.some((product) => product.slug === tee.slug)).toBe(false);
    expect(related[0].category).toBe("apparel");
  });

  it("builds a colourway gallery with shared imagery last", () => {
    const aura = getProduct("aura-slide");
    if (!aura) throw new Error("fixture missing");
    const stone = imagesForColor(aura, "stone");
    expect(stone[0].colorId).toBe("stone");
    expect(stone.at(-1)?.colorId).toBeUndefined();
    expect(imagesForColor(aura, "unknown").every((image) => !image.colorId)).toBe(true);
  });

  it("expands one listing per colourway with colour-specific links", () => {
    const listings = toListings(all);
    const colourCount = all.reduce((sum, product) => sum + product.colors.length, 0);
    expect(listings).toHaveLength(colourCount);
    const stone = listings.find((listing) => listing.color.id === "stone");
    expect(stone?.href).toBe("/products/aura-slide/stone");
    expect(stone?.image.colorId).toBe("stone");
  });

  it("builds canonical product URLs and resolves colourways safely", () => {
    const aura = getProduct("aura-slide");
    if (!aura) throw new Error("fixture missing");
    expect(productHref(aura)).toBe("/products/aura-slide");
    expect(productHref(aura, "cognac")).toBe("/products/aura-slide");
    expect(productHref(aura, "stone")).toBe("/products/aura-slide/stone");
    expect(resolveColor(aura, "stone").id).toBe("stone");
    expect(resolveColor(aura, "violet").id).toBe("cognac");
    expect(resolveColor(aura, undefined).id).toBe("cognac");
  });

  it("flags every product as demo data", () => {
    expect(all.every((product) => product.isDemo)).toBe(true);
  });
});
