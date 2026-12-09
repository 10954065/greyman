"use client";

import { Menu, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { primaryNav } from "@/data/site";
import { useCart } from "@/lib/cart/cart-context";
import { isActivePath } from "@/lib/navigation";

import { AnnouncementBar } from "./announcement-bar";
import { MobileMenu } from "./mobile-menu";
import { SearchOverlay } from "./search-overlay";

const SCROLL_THRESHOLD = 24;

type SiteHeaderProps = {
  /** Float transparently over a full-bleed hero until the page scrolls. */
  overlay?: boolean;
};

export function SiteHeader({ overlay = false }: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { count, isHydrated, openBag } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isSolid = !overlay || isScrolled;
  const bagLabel = isHydrated && count > 0 ? `Bag, ${count} ${count === 1 ? "item" : "items"}` : "Bag";

  const openSearch = () => {
    setIsMenuOpen(false);
    setIsSearchOpen(true);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-transform duration-700 ease-luxe ${
          isScrolled ? "-translate-y-8" : "translate-y-0"
        }`}
      >
        <AnnouncementBar />
        <div
          className={`border-b transition-[background-color,color,border-color] duration-700 ease-luxe ${
            isSolid
              ? "border-line bg-ivory/90 text-ink backdrop-blur-md backdrop-saturate-150"
              : "border-transparent bg-transparent text-ink"
          }`}
        >
          <nav
            aria-label="Primary"
            className="container-site grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-18"
          >
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setIsMenuOpen(true)}
                className="-ml-2 inline-flex size-11 items-center justify-center lg:hidden"
                aria-label="Open menu"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                <Menu className="size-5" strokeWidth={1.25} />
              </button>
              <ul className="hidden items-center gap-10 lg:flex">
                {primaryNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                      className="link-draw pb-0.5 text-nav"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link href="/" className="wordmark text-[0.95rem] lg:text-[1.05rem]" aria-label="GREYMAN, home">
              Greyman
            </Link>

            <div className="flex items-center justify-end gap-1 lg:gap-8">
              <button
                type="button"
                onClick={openSearch}
                className="link-draw hidden items-center gap-2 pb-0.5 text-nav lg:inline-flex"
                aria-label="Search the collection"
              >
                <Search className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                Search
              </button>
              <button
                type="button"
                onClick={openBag}
                className="-mr-2 inline-flex min-h-11 min-w-11 items-center justify-center gap-2 lg:mr-0"
                aria-label={bagLabel}
              >
                <ShoppingBag className="size-5 lg:hidden" strokeWidth={1.25} aria-hidden="true" />
                <span className="hidden text-nav lg:inline">Bag</span>
                <span
                  aria-hidden="true"
                  className={`text-label tabular-nums transition-opacity duration-500 ${
                    isHydrated && count > 0 ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {isHydrated ? count : 0}
                </span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {!overlay && <div aria-hidden="true" className="h-24 lg:h-[6.5rem]" />}

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} onSearch={openSearch} />
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
