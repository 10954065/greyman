import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { footerGroups, site } from "@/data/site";

import { FooterWordmark } from "./footer-wordmark";

/** Footer links are set in the serif; Cormorant runs small, so it sits a step above body size. */
const LINK_CLASS =
  "link-draw pb-0.5 font-serif text-lede leading-snug font-normal text-ivory/85 transition-colors duration-500 hover:text-ivory";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ivory">
      {/* Bottom padding keeps the last line clear of the floating scroll-jump button. */}
      <div className="container-site pt-20 pb-20 lg:pt-28 lg:pb-28">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <p className="font-serif text-title font-light leading-tight">
              Made slowly. Made imperfectly. Made by a human.
            </p>
            <p className="mt-6 eyebrow text-ivory/60">
              {site.origin} · {site.coordinates}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {footerGroups.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="eyebrow text-ivory/50">{group.title}</h2>
                <ul className="mt-5 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={LINK_CLASS}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div>
              <h2 className="eyebrow text-ivory/50">Follow</h2>
              <ul className="mt-5 space-y-2.5">
                <li>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${LINK_CLASS} inline-flex items-center gap-1.5`}
                  >
                    Instagram <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <FooterWordmark />

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/15 pt-8 eyebrow text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.legalName}. All rights reserved.
          </p>
          <p>Concept preview by Sunleon Router Enterprise. Prices and stock are illustrative.</p>
        </div>
      </div>
    </footer>
  );
}
