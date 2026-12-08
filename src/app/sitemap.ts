import type { MetadataRoute } from "next";

import { site } from "@/data/site";
import { getCollections, getProducts, productHref } from "@/lib/catalog/repository";

const STATIC_ROUTES = ["/", "/shop", "/collections", "/philosophy", "/contact", "/shipping", "/returns", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();

  const staticEntries = STATIC_ROUTES.map((path) => ({
    url: url(path),
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));

  const collectionEntries = getCollections().map((collection) => ({
    url: url(`/collections/${collection.slug}`),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const productEntries = getProducts().flatMap((product) =>
    product.colors.map((color) => ({
      url: url(productHref(product, color.id)),
      lastModified: new Date(product.releasedAt),
      changeFrequency: "weekly" as const,
      priority: 0.9,
      images: product.images.filter((image) => !image.colorId || image.colorId === color.id).map((image) => url(image.src)),
    })),
  );

  return [...staticEntries, ...collectionEntries, ...productEntries];
}
