"use client";

import { ArrowUpRight, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { primaryNav, site } from "@/data/site";
import { useModal } from "@/hooks/use-modal";
import { isActivePath } from "@/lib/navigation";

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  onSearch: () => void;
};

const SECONDARY_LINKS = [
  { label: "Contact", href: "/contact" },
  { label: "Shipping", href: "/shipping" },
  { label: "Returns", href: "/returns" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function MobileMenu({ isOpen, onClose, onSearch }: MobileMenuProps) {
  const panelRef = useModal(isOpen, onClose);
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-menu"
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="grain fixed inset-0 z-50 flex flex-col bg-ivory text-ink lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <div className="container-site flex h-16 shrink-0 items-center justify-between border-b border-line">
            <span className="wordmark text-[0.95rem]">Greyman</span>
            <button
              type="button"
              onClick={onClose}
              className="-mr-2 inline-flex size-11 items-center justify-center"
              aria-label="Close menu"
            >
              <X className="size-5" strokeWidth={1.25} />
            </button>
          </div>

          <nav aria-label="Mobile" className="container-site flex flex-1 flex-col justify-between overflow-y-auto py-10">
            <ul className="space-y-2">
              {primaryNav.map((item, index) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.08 + index * 0.07, ease: EASE }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                    className="block text-[clamp(2rem,9vw,2.75rem)] leading-[1.25] font-light tracking-[-0.015em] decoration-1 underline-offset-[0.18em] aria-[current=page]:underline"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <motion.div
              className="mt-12 space-y-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
            >
              <button type="button" onClick={onSearch} className="flex min-h-11 items-center gap-3 text-nav">
                <Search className="size-4" strokeWidth={1.5} aria-hidden="true" />
                Search the collection
              </button>
              <ul className="flex flex-wrap gap-x-8 gap-y-3">
                {SECONDARY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={onClose} className="text-nav text-mute">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex items-end justify-between border-t border-line pt-6">
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-nav"
                >
                  Instagram <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                </a>
                <p className="text-nav text-mute">{site.coordinates}</p>
              </div>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
