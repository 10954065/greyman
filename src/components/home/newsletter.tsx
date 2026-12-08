"use client";

import { ArrowRight } from "lucide-react";
import { useId, useState, type FormEvent } from "react";

import { validateEmail, type NewsletterResponse } from "@/lib/newsletter";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "error"; message: string }
  | { kind: "done"; stored: boolean };

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const inputId = useId();
  const messageId = useId();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const clientError = validateEmail(email);
    if (clientError) {
      setStatus({ kind: "error", message: clientError });
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company: new FormData(form).get("company") ?? "" }),
      });
      const result = (await response.json()) as NewsletterResponse;
      if (!result.ok) {
        setStatus({ kind: "error", message: result.error });
        return;
      }
      setStatus({ kind: "done", stored: result.stored });
      setEmail("");
    } catch {
      setStatus({ kind: "error", message: "Something interrupted the connection. Please try again." });
    }
  };

  const hasError = status.kind === "error";

  return (
    <section aria-labelledby="newsletter-title" className="border-t border-line py-[var(--spacing-section)]">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <p className="eyebrow text-mute">Correspondence</p>
          <h2 id="newsletter-title" className="mt-5 font-serif text-headline font-light">
            Stay close to Greyman.
          </h2>
          <p className="mt-6 max-w-md text-body text-charcoal">
            New pieces, studio notes and private releases, sent rarely and only when there is something worth saying.
          </p>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          {status.kind === "done" ? (
            <div role="status" className="border-b border-ink pb-4">
              <p className="font-serif text-title font-light">Thank you.</p>
              <p className="mt-2 text-body text-charcoal">
                {status.stored
                  ? "You are on the list. We will be in touch, quietly."
                  : "Your address was validated but not stored: sign-ups open when the site launches."}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <label htmlFor={inputId} className="eyebrow text-mute">
                Email address
              </label>
              <div
                className={`mt-3 flex items-center border-b transition-colors ${
                  hasError ? "border-error" : "border-ink"
                }`}
              >
                <input
                  id={inputId}
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (hasError) setStatus({ kind: "idle" });
                  }}
                  aria-invalid={hasError}
                  aria-describedby={messageId}
                  placeholder="you@example.com"
                  className="min-h-14 w-full bg-transparent text-lede placeholder:text-mute/60 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status.kind === "submitting"}
                  className="inline-flex min-h-14 shrink-0 items-center gap-3 pl-4 text-label uppercase tracking-wide"
                >
                  {status.kind === "submitting" ? "Sending" : "Subscribe"}
                  <ArrowRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
                </button>
              </div>
              {/* Honeypot, hidden from people and assistive tech. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Company
                  <input type="text" name="company" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <p id={messageId} role={hasError ? "alert" : undefined} className="mt-3 min-h-6 text-label">
                {hasError ? (
                  <span className="text-error">{status.message}</span>
                ) : (
                  <span className="text-mute">By subscribing you agree to our privacy policy. Unsubscribe anytime.</span>
                )}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
