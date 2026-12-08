import { collections } from "@/data/collections";
import { products } from "@/data/products";
import type { CategorySlug, ColorOption, Collection, ImageAsset, Product } from "@/types/catalog";

/**
 * Read access to the catalogue. Today it reads static demo data; swapping in
 * a CMS or commerce backend only requires changing this module.
 */

export function getProducts(): readonly Product[] {
  return products;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured).toSorted((a, b) => b.rank - a.rank);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((candidate) => candidate.slug !== product.slug)
    .toSorted((a, b) => {
      const aSame = a.category === product.category ? 1 : 0;
      const bSame = b.category === product.category ? 1 : 0;
      return bSame - aSame || b.rank - a.rank;
    })
    .slice(0, limit);
}

export function getCollections(): readonly Collection[] {
  return collections;
}

export function getCollection(slug: string): Collection | undefined {
  return collections.find((collection) => collection.slug === slug);
}

export function getCollectionForCategory(category: CategorySlug): Collection | undefined {
  return collections.find((collection) => collection.category === category);
}

/** Gallery for one colourway: its own frames first, then shared imagery. */
export function imagesForColor(product: Product, colorId: string): ImageAsset[] {
  const own = product.images.filter((image) => image.colorId === colorId);
  const shared = product.images.filter((image) => !image.colorId);
  const gallery = [...own, ...shared];
  return gallery.length ? gallery : product.images;
}

/** Canonical URL for a product, with a path segment for non-default colourways. */
export function productHref(product: Product, colorId?: string): string {
  const isDefault = !colorId || colorId === product.colors[0]?.id;
  return isDefault ? `/products/${product.slug}` : `/products/${product.slug}/${colorId}`;
}

/** Resolves a colourway id from the URL, falling back to the default. */
export function resolveColor(product: Product, colorId: string | undefined): ColorOption {
  return product.colors.find((color) => color.id === colorId) ?? product.colors[0];
}

/** One shop tile per colourway, the way luxury houses merchandise. */
export interface ProductListing {
  product: Product;
  color: ColorOption;
  image: ImageAsset;
  hoverImage: ImageAsset | undefined;
  href: string;
}

export function toListings(items: readonly Product[]): ProductListing[] {
  return items.flatMap((product) =>
    product.colors.map((color) => {
      const gallery = imagesForColor(product, color.id);
      return {
        product,
        color,
        image: gallery[0],
        hoverImage: gallery[1],
        href: productHref(product, color.id),
      };
    }),
  );
}
