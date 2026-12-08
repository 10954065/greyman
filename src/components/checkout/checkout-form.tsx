"use client";

import { Lock } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";

import { Button, ButtonLink } from "@/components/ui/button";
import { useCart } from "@/lib/cart/cart-context";
import {
  GHANA_REGIONS,
  PAYMENT_METHODS,
  checkoutSchema,
  fieldErrorsFrom,
  type CheckoutField,
  type CheckoutResponse,
} from "@/lib/checkout/schema";
import { formatMoney } from "@/lib/money";

import { OrderSummary } from "./order-summary";

type Errors = Partial<Record<CheckoutField, string>>;

type Notice = { tone: "info" | "error"; title: string; message: string } | null;

const INPUT =
  "mt-2 block min-h-12 w-full border border-line bg-paper px-4 text-body transition-colors placeholder:text-mute/60 focus:border-ink focus:outline-none aria-[invalid=true]:border-error";

function Field({
  name,
  label,
  error,
  children,
  hint,
}: {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
}) {
  const id = useId();
  const messageId = `${id}-message`;
  return (
    <div>
      <label htmlFor={id} className="eyebrow text-charcoal">
        {label}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": error || hint ? messageId : undefined })}
      {(error || hint) && (
        <p id={messageId} className={`mt-2 text-label ${error ? "text-error" : "text-mute"}`} data-field={name}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

export function CheckoutForm({ paymentsEnabled }: { paymentsEnabled: boolean }) {
  const { order, lines, isHydrated, openBag } = useCart();
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState<Notice>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isHydrated) {
    return <div className="h-[60vh] animate-pulse bg-stone/40" aria-hidden="true" />;
  }

  if (order.lines.length === 0) {
    return (
      <div className="flex flex-col items-start border-t border-line py-20">
        <p className="font-serif text-title font-light">Your bag is empty.</p>
        <p className="mt-3 text-body text-mute">Add a piece to begin checkout.</p>
        <ButtonLink href="/shop" className="mt-8">
          Discover the collection
        </ButtonLink>
      </div>
    );
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(null);
    const form = new FormData(event.currentTarget);
    const input = {
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      fullName: String(form.get("fullName") ?? ""),
      address: String(form.get("address") ?? ""),
      city: String(form.get("city") ?? ""),
      region: String(form.get("region") ?? ""),
      notes: String(form.get("notes") ?? ""),
      paymentMethod: String(form.get("paymentMethod") ?? ""),
      lines,
    };

    const parsed = checkoutSchema.safeParse(input);
    if (!parsed.success) {
      const nextErrors = fieldErrorsFrom(parsed.error);
      setErrors(nextErrors);
      const first = Object.keys(nextErrors)[0];
      if (first) document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const result = (await response.json()) as CheckoutResponse;
      if (result.ok) {
        window.location.assign(result.authorizationUrl);
        return;
      }
      if (result.code === "invalid") setErrors(result.fieldErrors);
      if (result.code === "stale_bag") openBag();
      setNotice({
        tone: result.code === "payments_not_configured" ? "info" : "error",
        title: result.code === "payments_not_configured" ? "Payment step not yet active" : "We couldn't continue",
        message: result.message,
      });
    } catch {
      setNotice({ tone: "error", title: "Connection interrupted", message: "Please check your connection and try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-12">
      <form onSubmit={handleSubmit} noValidate className="min-w-0 space-y-14 lg:col-span-7">
        <fieldset className="space-y-6">
          <legend className="mb-6 font-serif text-title font-light">Contact</legend>
          <Field name="email" label="Email" error={errors.email}>
            {(props) => <input {...props} name="email" type="email" autoComplete="email" className={INPUT} />}
          </Field>
          <Field name="phone" label="Phone" error={errors.phone} hint="For delivery updates and Mobile Money prompts.">
            {(props) => (
              <input {...props} name="phone" type="tel" autoComplete="tel" placeholder="024 123 4567" className={INPUT} />
            )}
          </Field>
        </fieldset>

        <fieldset className="space-y-6">
          <legend className="mb-6 font-serif text-title font-light">Delivery</legend>
          <Field name="fullName" label="Full name" error={errors.fullName}>
            {(props) => <input {...props} name="fullName" autoComplete="name" className={INPUT} />}
          </Field>
          <Field name="address" label="Address" error={errors.address} hint="House number, street, area or GhanaPost GPS address.">
            {(props) => <input {...props} name="address" autoComplete="street-address" className={INPUT} />}
          </Field>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field name="city" label="Town or city" error={errors.city}>
              {(props) => <input {...props} name="city" autoComplete="address-level2" className={INPUT} />}
            </Field>
            <Field name="region" label="Region" error={errors.region}>
              {(props) => (
                <select {...props} name="region" defaultValue="" className={`${INPUT} cursor-pointer`}>
                  <option value="" disabled>
                    Select a region
                  </option>
                  {GHANA_REGIONS.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
              )}
            </Field>
          </div>
          <Field name="notes" label="Delivery notes (optional)" error={errors.notes}>
            {(props) => <textarea {...props} name="notes" rows={3} className={`${INPUT} py-3`} />}
          </Field>
        </fieldset>

        <fieldset aria-describedby={errors.paymentMethod ? "payment-error" : undefined}>
          <legend className="mb-6 font-serif text-title font-light">Payment</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {PAYMENT_METHODS.map((method, index) => (
              <label
                key={method.id}
                className="flex cursor-pointer gap-4 border border-line bg-paper p-5 transition-colors has-[:checked]:border-ink"
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.id}
                  defaultChecked={index === 0}
                  className="mt-1 size-4 accent-ink"
                />
                <span>
                  <span className="block text-body font-medium">{method.label}</span>
                  <span className="mt-1 block text-label text-mute">{method.description}</span>
                </span>
              </label>
            ))}
          </div>
          {errors.paymentMethod && (
            <p id="payment-error" className="mt-2 text-label text-error">
              {errors.paymentMethod}
            </p>
          )}
          {!paymentsEnabled && (
            <p className="mt-5 border-l border-ink pl-4 text-label text-charcoal">
              Payments activate once Greyman&rsquo;s Paystack merchant account is connected. In this preview your details
              are validated and your order is priced securely, but no payment is requested or taken.
            </p>
          )}
        </fieldset>

        {notice && (
          <div
            role={notice.tone === "error" ? "alert" : "status"}
            className={`border p-5 ${notice.tone === "error" ? "border-error text-error" : "border-ink bg-paper"}`}
          >
            <p className="eyebrow">{notice.title}</p>
            <p className="mt-2 text-body">{notice.message}</p>
          </div>
        )}

        <div>
          <Button type="submit" disabled={isSubmitting} className="w-full">
            <Lock className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
            {isSubmitting ? "Securing your order" : `Continue to payment · ${formatMoney(order.subtotal)}`}
          </Button>
          <p className="mt-4 text-center text-label text-mute">
            You will complete payment on Paystack&rsquo;s secure page. Card details never touch this site.
          </p>
        </div>
      </form>

      <div className="min-w-0 lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <OrderSummary order={order} />
        </div>
      </div>
    </div>
  );
}
