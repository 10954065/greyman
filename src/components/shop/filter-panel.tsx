"use client";

import { useId, type ReactNode } from "react";

import { PRICE_RANGES, getColorOptions, getSizeGroups, matchPriceRange } from "@/lib/catalog/facets";
import type { CatalogQuery } from "@/lib/catalog/query";
import { getProducts } from "@/lib/catalog/repository";

type FilterPanelProps = {
  query: CatalogQuery;
  onChange: (patch: Partial<CatalogQuery>) => void;
};

function toggle(list: readonly string[], value: string): string[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-line py-6 first:border-t-0 first:pt-0">
      <legend className="float-left mb-4 w-full eyebrow">{title}</legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

export function FilterPanel({ query, onChange }: FilterPanelProps) {
  const products = getProducts();
  const sizeGroups = getSizeGroups(products);
  const colors = getColorOptions(products);
  const activeRange = matchPriceRange(query.minPrice, query.maxPrice);
  // Unique per instance: the sidebar and mobile sheet can coexist in the DOM.
  const priceGroupName = useId();

  return (
    <div>
      <Group title="Size">
        <div className="space-y-5">
          {sizeGroups.map((group) => (
            <div key={group.system}>
              <p className="mb-2 text-label text-mute">{group.label}</p>
              <div className="flex flex-wrap gap-1.5">
                {group.sizes.map((size) => {
                  const isActive = query.sizes.includes(size);
                  return (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => onChange({ sizes: toggle(query.sizes, size) })}
                      className={`inline-flex h-10 min-w-10 items-center justify-center border px-2.5 text-label transition-colors ${
                        isActive ? "border-ink bg-ink text-ivory" : "border-line hover:border-ink"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Group>

      <Group title="Colour">
        <ul className="space-y-1">
          {colors.map((color) => {
            const isActive = query.colors.includes(color.id);
            return (
              <li key={color.id}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onChange({ colors: toggle(query.colors, color.id) })}
                  className="flex min-h-10 w-full items-center gap-3 text-body"
                >
                  <span
                    className={`size-4 rounded-full border border-ink/20 ${
                      isActive ? "ring-1 ring-ink ring-offset-2 ring-offset-ivory" : ""
                    }`}
                    style={{ backgroundColor: color.swatch }}
                  />
                  <span className={isActive ? "text-ink" : "text-charcoal"}>{color.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </Group>

      <Group title="Price">
        <ul className="space-y-1">
          {[{ id: "any", label: "Any price", min: null, max: null }, ...PRICE_RANGES].map((range) => {
            const isActive =
              range.id === "any" ? query.minPrice === null && query.maxPrice === null : activeRange?.id === range.id;
            return (
              <li key={range.id}>
                <label className="flex min-h-10 cursor-pointer items-center gap-3 text-body">
                  <input
                    type="radio"
                    name={priceGroupName}
                    checked={isActive}
                    onChange={() => onChange({ minPrice: range.min, maxPrice: range.max })}
                    className="size-4 accent-ink"
                  />
                  {range.label}
                </label>
              </li>
            );
          })}
        </ul>
      </Group>

      <Group title="Availability">
        <label className="flex min-h-10 cursor-pointer items-center gap-3 text-body">
          <input
            type="checkbox"
            checked={query.inStockOnly}
            onChange={(event) => onChange({ inStockOnly: event.target.checked })}
            className="size-4 accent-ink"
          />
          In stock only
        </label>
      </Group>
    </div>
  );
}
