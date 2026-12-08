import { Plus } from "lucide-react";
import type { ReactNode } from "react";

type DisclosureProps = {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
};

/** Native <details> accordion: keyboard and screen-reader friendly, no JS. */
export function Disclosure({ title, children, defaultOpen = false }: DisclosureProps) {
  return (
    <details open={defaultOpen} className="group border-b border-line">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 eyebrow [&::-webkit-details-marker]:hidden">
        {title}
        <Plus
          className="size-3.5 shrink-0 transition-transform duration-500 ease-luxe group-open:rotate-45"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </summary>
      <div className="pb-6 text-body text-charcoal">{children}</div>
    </details>
  );
}
