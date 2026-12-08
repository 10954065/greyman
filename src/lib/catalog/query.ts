import type { CategorySlug, Product } from "@/types/catalog";

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

const CATEGORY_VALUES: readonly CategorySlug[] = ["footwear", "apparel", "signature"];
const SORT_VALUES: readonly SortValue[] = SORT_OPTIONS.map((option) => option.value);
const MAX_QUERY_LENGTH = 80;

export interface CatalogQuery {
  category: CategorySlug | null;
  sizes: string[];
  colors: string[];
  /** Minor units, inclusive. */
  minPrice: number | null;
  /** Minor units, inclusive. */
  maxPrice: number | null;
  inStockOnly: boolean;
  search: string;
  sort: SortValue;
}

export const DEFAULT_QUERY: CatalogQuery = {
  category: null,
  sizes: [],
  colors: [],
  minPrice: null,
  maxPrice: null,
  inStockOnly: false,
  search: "",
  sort: "featured",
};

function parseList(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0 && item.length <= 24);
}

/** Major-unit (cedi) URL value to minor units, or null if invalid. */
function parsePrice(value: string | null): number | null {
  if (!value) return null;
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return null;
  return Math.round(parsed * 100);
}

function isCategory(value: string | null): value is CategorySlug {
  return value !== null && (CATEGORY_VALUES as readonly string[]).includes(value);
}

function isSort(value: string | null): value is SortValue {
  return value !== null && (SORT_VALUES as readonly string[]).includes(value);
}

/** Reads and validates catalogue filters from URL search params. */
export function parseCatalogQuery(params: URLSearchParams): CatalogQuery {
  const category = params.get("category");
  const sort = params.get("sort");
  return {
    category: isCategory(category) ? category : null,
    sizes: parseList(params.get("size")),
    colors: parseList(params.get("color")),
    minPrice: parsePrice(params.get("min")),
    maxPrice: parsePrice(params.get("max")),
    inStockOnly: params.get("available") === "1",
    search: (params.get("q") ?? "").trim().slice(0, MAX_QUERY_LENGTH),
    sort: isSort(sort) ? sort : "featured",
  };
}

/** Serialises a query back to URL params, omitting defaults for clean URLs. */
export function serializeCatalogQuery(query: CatalogQuery): URLSearchParams {
  const params = new URLSearchParams();
  if (query.category) params.set("category", query.category);
  if (query.sizes.length) params.set("size", query.sizes.join(","));
  if (query.colors.length) params.set("color", query.colors.join(","));
  if (query.minPrice !== null) params.set("min", String(query.minPrice / 100));
  if (query.maxPrice !== null) params.set("max", String(query.maxPrice / 100));
  if (query.inStockOnly) params.set("available", "1");
  if (query.search) params.set("q", query.search);
  if (query.sort !== "featured") params.set("sort", query.sort);
  return params;
}

export function isProductAvailable(product: Product): boolean {
  return product.sizes.some((size) => !product.soldOutSizes.includes(size));
}

function matchesSearch(product: Product, search: string): boolean {
  if (!search) return true;
  const haystack = [product.name, product.descriptor, product.collection, product.category]
    .join(" ")
    .toLowerCase();
  return search
    .toLowerCase()
    .split(/\s+/)
    .every((term) => haystack.includes(term));
}

function compareProducts(sort: SortValue): (a: Product, b: Product) => number {
  switch (sort) {
    case "newest":
      return (a, b) => b.releasedAt.localeCompare(a.releasedAt);
    case "price-asc":
      return (a, b) => a.price - b.price;
    case "price-desc":
      return (a, b) => b.price - a.price;
    case "featured":
    default:
      return (a, b) => b.rank - a.rank;
  }
}

/** Applies every filter, then sorts. Returns a new array. */
export function applyCatalogQuery(products: readonly Product[], query: CatalogQuery): Product[] {
  return products
    .filter((product) => !query.category || product.category === query.category)
    .filter(
      (product) =>
        !query.sizes.length ||
        query.sizes.some((size) => product.sizes.includes(size) && !product.soldOutSizes.includes(size)),
    )
    .filter((product) => !query.colors.length || product.colors.some((c) => query.colors.includes(c.id)))
    .filter((product) => query.minPrice === null || product.price >= query.minPrice)
    .filter((product) => query.maxPrice === null || product.price <= query.maxPrice)
    .filter((product) => !query.inStockOnly || isProductAvailable(product))
    .filter((product) => matchesSearch(product, query.search))
    .toSorted(compareProducts(query.sort));
}

export function countActiveFilters(query: CatalogQuery): number {
  return (
    (query.category ? 1 : 0) +
    query.sizes.length +
    query.colors.length +
    (query.minPrice !== null || query.maxPrice !== null ? 1 : 0) +
    (query.inStockOnly ? 1 : 0)
  );
}
