import { site } from "@/data/site";
import { isProductAvailable } from "@/lib/catalog/query";
import { imagesForColor, productHref } from "@/lib/catalog/repository";
import type { ColorOption, Product } from "@/types/catalog";

/**
 * schema.org Product data. Built only from our own typed catalogue (never
 * user input) and serialised with `<` escaped so it cannot break out of the
 * script element.
 */
export function ProductJsonLd({ product, color }: { product: Product; color: ColorOption }) {
  const url = new URL(productHref(product, color.id), site.url).toString();
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name}${product.colors.length > 1 ? ` — ${color.name}` : ""}`,
    description: product.description,
    image: imagesForColor(product, color.id).map((image) => new URL(image.src, site.url).toString()),
    brand: { "@type": "Brand", name: site.name },
    color: color.name,
    sku: `${product.slug}-${color.id}`,
    url,
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: product.currency,
      price: (product.price / 100).toFixed(2),
      availability: isProductAvailable(product) ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
