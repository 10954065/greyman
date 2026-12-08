"use client";

import { BrandImage } from "@/components/ui/brand-image";
import { DemoNote } from "@/components/ui/demo-note";
import { imagesForColor } from "@/lib/catalog/repository";
import type { PricedOrder } from "@/lib/checkout/order";
import { formatMoney } from "@/lib/money";

export function OrderSummary({ order }: { order: PricedOrder }) {
  return (
    <section aria-labelledby="summary-title" className="bg-paper p-6 lg:p-10">
      <h2 id="summary-title" className="eyebrow">
        Order summary
      </h2>
      <ul className="mt-6 divide-y divide-line">
        {order.lines.map((line) => (
          <li key={`${line.product.slug}-${line.colorId}-${line.size}`} className="flex gap-4 py-5">
            <div className="relative aspect-[4/5] w-16 shrink-0 overflow-hidden bg-ivory">
              <BrandImage image={imagesForColor(line.product, line.colorId)[0]} fill sizes="64px" className="object-cover" />
              <span className="absolute top-0 right-0 inline-flex size-5 items-center justify-center bg-ink text-[0.625rem] text-ivory tabular-nums">
                {line.quantity}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-body font-medium">{line.product.name}</p>
              <p className="text-label text-mute">
                {line.colorName} · Size {line.size}
              </p>
            </div>
            <p className="text-body tabular-nums">{formatMoney(line.lineTotal)}</p>
          </li>
        ))}
      </ul>
      <dl className="mt-4 space-y-3 border-t border-line pt-6 text-body">
        <div className="flex justify-between">
          <dt className="text-charcoal">Subtotal</dt>
          <dd className="tabular-nums">{formatMoney(order.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-charcoal">Delivery</dt>
          <dd className="text-mute">Confirmed by Greyman</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <dt className="eyebrow">Total</dt>
          <dd className="text-lede tabular-nums">{formatMoney(order.subtotal)}</dd>
        </div>
      </dl>
      <DemoNote className="mt-6" />
    </section>
  );
}
