import type { Metadata } from "next";

import { CheckoutForm } from "@/components/checkout/checkout-form";
import { PageHeader } from "@/components/ui/page-header";
import { isPaystackConfigured } from "@/lib/payments/paystack";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="pb-[var(--spacing-section)]">
      <PageHeader eyebrow="Checkout" title="Almost yours." />
      <div className="container-site">
        <CheckoutForm paymentsEnabled={isPaystackConfigured()} />
      </div>
    </div>
  );
}
