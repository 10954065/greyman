import type { Currency } from "@/types/catalog";

const MINOR_UNITS_PER_MAJOR = 100;

const formatters = new Map<Currency, Intl.NumberFormat>();

function getFormatter(currency: Currency): Intl.NumberFormat {
  const cached = formatters.get(currency);
  if (cached) return cached;
  const formatter = new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency,
    currencyDisplay: "symbol",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  formatters.set(currency, formatter);
  return formatter;
}

/** Formats an amount held in minor units (pesewas) for display. */
export function formatMoney(minorUnits: number, currency: Currency = "GHS"): string {
  return getFormatter(currency).format(minorUnits / MINOR_UNITS_PER_MAJOR);
}
