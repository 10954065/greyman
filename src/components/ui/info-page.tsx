import type { InfoPageContent } from "@/data/policies";

import { PageHeader } from "./page-header";

/** Calm, readable template for client-care and legal pages. */
export function InfoPage({ content }: { content: InfoPageContent }) {
  return (
    <div className="pb-section">
      <PageHeader eyebrow={content.eyebrow} title={content.title} lede={content.intro} />
      <div className="container-site">
        {content.isDraft && (
          <p className="mb-14 max-w-[var(--container-prose)] border-l border-ink pl-4 text-label text-charcoal">
            Draft for review. This page shows the intended structure and tone; Greyman will confirm every policy
            detail before launch.
          </p>
        )}
        <div className="max-w-[var(--container-prose)] divide-y divide-line border-t border-line">
          {content.sections.map((section) => (
            <section key={section.heading} className="grid gap-4 py-10 sm:grid-cols-[12rem_1fr] sm:gap-10">
              <h2 className="eyebrow">{section.heading}</h2>
              <div className="space-y-4 text-body text-charcoal">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
