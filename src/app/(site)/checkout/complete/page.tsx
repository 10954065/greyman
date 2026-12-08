import type { Metadata } from "next";
import { Suspense } from "react";

import { ClearBag } from "@/components/checkout/clear-bag";
import { ButtonLink } from "@/components/ui/button";
import { formatMoney } from "@/lib/money";
import { isPaystackConfigured, verifyTransaction, type VerifiedTransaction } from "@/lib/payments/paystack";

export const metadata: Metadata = {
  title: "Order status",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<{ reference?: string | string[]; trxref?: string | string[] }>;

const REFERENCE_PATTERN = /^[A-Za-z0-9-]{6,64}$/;

function Message({ title, body, children }: { title: string; body: string; children?: React.ReactNode }) {
  return (
    <div className="max-w-xl">
      <h1 className="font-serif text-headline font-light">{title}</h1>
      <p className="mt-6 text-lede text-charcoal">{body}</p>
      <div className="mt-10 flex flex-wrap gap-3">{children}</div>
    </div>
  );
}

async function OrderStatus({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const raw = params.reference ?? params.trxref;
  const reference = Array.isArray(raw) ? raw[0] : raw;

  if (!reference || !REFERENCE_PATTERN.test(reference)) {
    return (
      <Message title="No order to show." body="This page confirms payments returned from Paystack. There is nothing to confirm here.">
        <ButtonLink href="/shop">Continue shopping</ButtonLink>
      </Message>
    );
  }

  if (!isPaystackConfigured()) {
    return (
      <Message title="Payments are not active." body="This preview does not take payments, so there is no transaction to verify.">
        <ButtonLink href="/shop">Continue shopping</ButtonLink>
      </Message>
    );
  }

  let transaction: VerifiedTransaction;
  try {
    transaction = await verifyTransaction(reference);
  } catch {
    return (
      <Message
        title="We couldn't confirm your payment yet."
        body={`Your reference is ${reference}. If you were charged, your order is safe; please contact us and quote this reference.`}
      >
        <ButtonLink href="/contact">Contact client care</ButtonLink>
      </Message>
    );
  }

  if (transaction.status === "success") {
    return (
      <>
        <ClearBag />
        <Message
          title="Thank you."
          body={`Your payment of ${formatMoney(transaction.amount)} was received. Reference ${transaction.reference}. Greyman will be in touch to confirm delivery.`}
        >
          <ButtonLink href="/">Return home</ButtonLink>
        </Message>
      </>
    );
  }

  return (
    <Message
      title="Your payment was not completed."
      body={`Status: ${transaction.status}. Nothing has been charged for reference ${transaction.reference}. Your bag is saved.`}
    >
      <ButtonLink href="/checkout">Try again</ButtonLink>
      <ButtonLink href="/shop" variant="outline">
        Continue shopping
      </ButtonLink>
    </Message>
  );
}

export default function CheckoutCompletePage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="container-site py-[var(--spacing-section)]">
      <p className="eyebrow text-mute">Order status</p>
      <div className="mt-6">
        <Suspense fallback={<p className="text-body text-mute">Confirming your payment…</p>}>
          <OrderStatus searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
