"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useId, useRef, useState, useTransition } from "react";

import { ProductTile } from "@/components/product/product-tile";
import { Button } from "@/components/ui/button";
import { DemoNote } from "@/components/ui/demo-note";
import { useModal } from "@/hooks/use-modal";
import { matchPriceRange } from "@/lib/catalog/facets";
import {
  DEFAULT_QUERY,
  SORT_OPTIONS,
  applyCatalogQuery,
  countActiveFilters,
  parseCatalogQuery,
  serializeCatalogQuery,
  type CatalogQuery,
  type SortValue,
} from "@/lib/catalog/query";
import { getCollections, getProducts, toListings } from "@/lib/catalog/repository";
import type { CategorySlug } from "@/types/catalog";

import { FilterPanel } from "./filter-panel";

const SEARCH_DEBOUNCE_MS = 300;

export function ShopView() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const sheetRef = useModal(isSheetOpen, () => setIsSheetOpen(false));
  const sortId = useId();
  const searchId = useId();
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const query = parseCatalogQuery(new URLSearchParams(searchParams.toString()));
  const [searchDraft, setSearchDraft] = useState(query.search);

  const listings = toListings(applyCatalogQuery(getProducts(), query)).filter(
    (listing) => query.colors.length === 0 || query.colors.includes(listing.color.id),
  );
  const activeCount = countActiveFilters(query);
  const categories = getCollections();

  const update = (patch: Partial<CatalogQuery>) => {
    const params = serializeCatalogQuery({ ...query, ...patch }).toString();
    startTransition(() => {
      router.replace(params ? `${pathname}?${params}` : pathname, { scroll: false });
    });
  };

  const handleSearch = (value: string) => {
    setSearchDraft(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => update({ search: value.trim() }), SEARCH_DEBOUNCE_MS);
  };

  const clearAll = () => {
    setSearchDraft("");
    update({ ...DEFAULT_QUERY, sort: query.sort });
  };

  const priceLabel = matchPriceRange(query.minPrice, query.maxPrice)?.label;
  const chips: { key: string; label: string; remove: () => void }[] = [
    ...query.sizes.map((size) => ({
      key: `size-${size}`,
      label: `Size ${size}`,
      remove: () => update({ sizes: query.sizes.filter((item) => item !== size) }),
    })),
    ...query.colors.map((color) => ({
      key: `color-${color}`,
      label: color.charAt(0).toUpperCase() + color.slice(1),
      remove: () => update({ colors: query.colors.filter((item) => item !== color) }),
    })),
    ...(query.minPrice !== null || query.maxPrice !== null
      ? [{ key: "price", label: priceLabel ?? "Custom price", remove: () => update({ minPrice: null, maxPrice: null }) }]
      : []),
    ...(query.inStockOnly ? [{ key: "stock", label: "In stock", remove: () => update({ inStockOnly: false }) }] : []),
  ];

  const tabClass = (isActive: boolean) =>
    `relative shrink-0 pb-3 eyebrow transition-colors ${isActive ? "text-ink" : "text-mute hover:text-ink"}`;

  return (
    <div className="container-site">
      {/* Category tabs */}
      <nav aria-label="Categories" className="no-scrollbar -mx-gutter overflow-x-auto px-gutter">
        <ul className="flex gap-8 border-b border-line">
          {[{ category: null, label: "All" }, ...categories.map((c) => ({ category: c.category, label: c.categoryLabel }))].map(
            (tab) => {
              const isActive = query.category === (tab.category as CategorySlug | null);
              return (
                <li key={tab.label}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => update({ category: tab.category as CategorySlug | null })}
                    className={tabClass(isActive)}
                  >
                    {tab.label}
                    {isActive && (
                      <motion.span layoutId="shop-tab" className="absolute inset-x-0 -bottom-px h-px bg-ink" />
                    )}
                  </button>
                </li>
              );
            },
          )}
        </ul>
      </nav>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-6">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setIsSheetOpen(true)}
            className="inline-flex min-h-11 items-center gap-2 eyebrow lg:hidden"
          >
            <SlidersHorizontal className="size-4" strokeWidth={1.25} aria-hidden="true" />
            Filter & sort {activeCount > 0 && <span className="text-mute">({activeCount})</span>}
          </button>
          <label htmlFor={searchId} className="flex items-center gap-2 border-b border-line focus-within:border-ink">
            <Search className="size-3.5 text-mute" strokeWidth={1.5} aria-hidden="true" />
            <span className="sr-only">Search pieces</span>
            <input
              id={searchId}
              type="search"
              value={searchDraft}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Search"
              maxLength={80}
              className="h-10 w-32 bg-transparent text-body placeholder:text-mute focus:outline-none sm:w-48"
            />
          </label>
        </div>
        <div className="flex items-center gap-6">
          <p className="text-label text-mute" aria-live="polite">
            {listings.length} {listings.length === 1 ? "piece" : "pieces"}
          </p>
          <label htmlFor={sortId} className="hidden items-center gap-2 lg:flex">
            <span className="eyebrow text-mute">Sort</span>
            <select
              id={sortId}
              value={query.sort}
              onChange={(event) => update({ sort: event.target.value as SortValue })}
              className="min-h-10 cursor-pointer bg-transparent text-body focus:outline-none"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pb-6">
          {chips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.remove}
              className="inline-flex h-9 items-center gap-2 border border-line bg-paper px-3 text-label hover:border-ink"
              aria-label={`Remove filter: ${chip.label}`}
            >
              {chip.label}
              <X className="size-3" strokeWidth={1.5} aria-hidden="true" />
            </button>
          ))}
          <button type="button" onClick={clearAll} className="link-draw ml-2 pb-0.5 text-label text-mute">
            Clear all
          </button>
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-12">
        <aside aria-label="Filters" className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28 pr-6">
            <FilterPanel query={query} onChange={update} />
          </div>
        </aside>

        <section
          aria-labelledby="results-heading"
          className={`lg:col-span-9 transition-opacity duration-300 ${isPending ? "opacity-60" : ""}`}
        >
          <h2 id="results-heading" className="sr-only">
            Results
          </h2>
          {listings.length > 0 ? (
            <ul className="grid grid-cols-2 gap-x-4 gap-y-14 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
              {listings.map((listing, index) => (
                <li key={`${listing.product.slug}-${listing.color.id}`}>
                  <ProductTile
                    listing={listing}
                    priority={index < 3}
                    sizes="(min-width: 1024px) 22vw, 50vw"
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-start border-t border-line py-20">
              <p className="font-serif text-title font-light">Nothing matches these filters.</p>
              <p className="mt-3 max-w-sm text-body text-mute">Try removing a filter or searching for something else.</p>
              <Button variant="outline" onClick={clearAll} className="mt-8">
                Clear all filters
              </Button>
            </div>
          )}
          <DemoNote className="mt-16" />
        </section>
      </div>

      {/* Mobile filter sheet */}
      <AnimatePresence>
        {isSheetOpen && (
          <motion.div key="sheet" className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button
              type="button"
              tabIndex={-1}
              aria-label="Close filters"
              onClick={() => setIsSheetOpen(false)}
              className="absolute inset-0 bg-ink/40"
            />
            <motion.div
              ref={sheetRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="filter-sheet-title"
              className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col bg-ivory"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-6">
                <h2 id="filter-sheet-title" className="eyebrow">
                  Filter & sort
                </h2>
                <button
                  type="button"
                  onClick={() => setIsSheetOpen(false)}
                  className="-mr-2 inline-flex size-11 items-center justify-center"
                  aria-label="Close filters"
                >
                  <X className="size-5" strokeWidth={1.25} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-6">
                <fieldset className="pb-6">
                  <legend className="mb-4 eyebrow">Sort</legend>
                  <div className="space-y-1">
                    {SORT_OPTIONS.map((option) => (
                      <label key={option.value} className="flex min-h-10 items-center gap-3 text-body">
                        <input
                          type="radio"
                          name="sort-mobile"
                          checked={query.sort === option.value}
                          onChange={() => update({ sort: option.value })}
                          className="size-4 accent-ink"
                        />
                        {option.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="border-t border-line pt-6">
                  <FilterPanel query={query} onChange={update} />
                </div>
              </div>
              <div className="flex shrink-0 gap-3 border-t border-line px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <Button variant="outline" onClick={clearAll} className="flex-1 px-4">
                  Clear
                </Button>
                <Button onClick={() => setIsSheetOpen(false)} className="flex-[2] px-4">
                  Show {listings.length} {listings.length === 1 ? "piece" : "pieces"}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
