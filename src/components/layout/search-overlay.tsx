"use client";

import { ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";

import { BrandImage } from "@/components/ui/brand-image";
import { useModal } from "@/hooks/use-modal";
import { DEFAULT_QUERY, applyCatalogQuery } from "@/lib/catalog/query";
import { getProducts, toListings } from "@/lib/catalog/repository";
import { formatMoney } from "@/lib/money";

type SearchOverlayProps = {
  isOpen: boolean;
  onClose: () => void;
};

const SUGGESTIONS = ["Aura", "Script tee", "Crème de la Crème", "Trouser"];
const MAX_RESULTS = 6;

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [term, setTerm] = useState("");
  const router = useRouter();
  const panelRef = useModal(isOpen, onClose);
  const inputId = useId();

  const trimmed = term.trim();
  const results = trimmed
    ? toListings(applyCatalogQuery(getProducts(), { ...DEFAULT_QUERY, search: trimmed })).slice(0, MAX_RESULTS)
    : [];

  const close = () => {
    setTerm("");
    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!trimmed) return;
    router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    close();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="search"
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <button
            type="button"
            aria-label="Close search"
            tabIndex={-1}
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
            onClick={close}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            className="relative max-h-[100dvh] overflow-y-auto bg-ivory text-ink"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-site py-6 lg:py-10">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-mute">Search</p>
                <button
                  type="button"
                  onClick={close}
                  className="-mr-2 inline-flex size-11 items-center justify-center"
                  aria-label="Close search"
                >
                  <X className="size-5" strokeWidth={1.25} />
                </button>
              </div>

              <form role="search" onSubmit={handleSubmit} className="mt-4 flex items-end gap-4 border-b border-ink pb-3">
                <label htmlFor={inputId} className="sr-only">
                  Search the collection
                </label>
                <input
                  id={inputId}
                  data-autofocus
                  type="search"
                  value={term}
                  onChange={(event) => setTerm(event.target.value)}
                  placeholder="What are you looking for?"
                  autoComplete="off"
                  maxLength={80}
                  className="w-full bg-transparent font-serif text-title font-light placeholder:text-mute/70 focus:outline-none"
                />
                <button type="submit" aria-label="Show all results" className="inline-flex size-11 shrink-0 items-center justify-center">
                  <ArrowRight className="size-5" strokeWidth={1.25} />
                </button>
              </form>

              <div className="mt-8 min-h-24" aria-live="polite">
                {!trimmed && (
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <span className="eyebrow text-mute">Suggested</span>
                    {SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => setTerm(suggestion)}
                        className="link-draw pb-0.5 text-body"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}

                {trimmed && results.length === 0 && (
                  <p className="text-body text-mute">No pieces match &ldquo;{trimmed}&rdquo;. Try another word.</p>
                )}

                {results.length > 0 && (
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
                    {results.map((listing) => (
                      <li key={`${listing.product.slug}-${listing.color.id}`}>
                        <Link href={listing.href} onClick={close} className="group block">
                          <div className="relative aspect-[4/5] overflow-hidden bg-paper">
                            <BrandImage
                              image={listing.image}
                              fill
                              sizes="(min-width: 1024px) 15vw, 45vw"
                              className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.03]"
                            />
                          </div>
                          <p className="mt-3 text-body leading-snug">{listing.product.name}</p>
                          <p className="text-label text-mute">
                            {listing.color.name} · {formatMoney(listing.product.price)}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
