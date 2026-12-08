import { z } from "zod";

/** Shared by the form (instant feedback) and the API route (authoritative). */
export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "That email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  /** Honeypot: real visitors never see or fill this field. */
  company: z.string().max(200).optional().default(""),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

export type NewsletterResponse =
  | { ok: true; stored: boolean }
  | { ok: false; error: string };

export function validateEmail(email: string): string | null {
  const result = newsletterSchema.shape.email.safeParse(email);
  return result.success ? null : (result.error.issues[0]?.message ?? "Please enter a valid email address.");
}

const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;

/**
 * Best-effort, per-instance rate limiter. Adequate for a preview; production
 * should use a shared store (e.g. Redis) so limits hold across instances.
 */
export function createRateLimiter(limit = MAX_REQUESTS_PER_WINDOW, windowMs = WINDOW_MS) {
  const hits = new Map<string, number[]>();
  return function isAllowed(key: string, now = Date.now()): boolean {
    const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    hits.set(key, [...recent, now]);
    return true;
  };
}
