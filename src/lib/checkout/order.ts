import type { CartLine } from "@/lib/cart/cart-reducer";
import type { Product } from "@/types/catalog";

export interface PricedLine {
  product: Product;
  colorId: string;
  colorName: string;
  size: string;
  quantity: number;
  /** Minor units. */
  unitPrice: number;
  /** Minor units. */
  lineTotal: number;
}

export interface PricedOrder {
  lines: PricedLine[];
  /** Minor units. */
  subtotal: number;
  /** Lines that no longer match the catalogue (removed product, sold-out size…). */
  rejected: CartLine[];
}

/**
 * Prices bag lines against the catalogue. Always use this on the server so a
 * client can never dictate what it pays.
 */
export function priceOrder(lines: readonly CartLine[], catalog: readonly Product[]): PricedOrder {
  const bySlug = new Map(catalog.map((product) => [product.slug, product]));
  const priced: PricedLine[] = [];
  const rejected: CartLine[] = [];

  for (const line of lines) {
    const product = bySlug.get(line.productSlug);
    const color = product?.colors.find((option) => option.id === line.colorId);
    const sizeValid =
      product !== undefined && product.sizes.includes(line.size) && !product.soldOutSizes.includes(line.size);
    const quantityValid = Number.isInteger(line.quantity) && line.quantity > 0;

    if (!product || !color || !sizeValid || !quantityValid) {
      rejected.push(line);
      continue;
    }

    priced.push({
      product,
      colorId: color.id,
      colorName: color.name,
      size: line.size,
      quantity: line.quantity,
      unitPrice: product.price,
      lineTotal: product.price * line.quantity,
    });
  }

  return {
    lines: priced,
    subtotal: priced.reduce((sum, line) => sum + line.lineTotal, 0),
    rejected,
  };
}
