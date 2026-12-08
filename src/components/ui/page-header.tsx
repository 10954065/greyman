import type { ReactNode } from "react";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  lede?: ReactNode;
  className?: string;
};

export function PageHeader({ eyebrow, title, lede, className = "" }: PageHeaderProps) {
  return (
    <header className={`container-site pt-12 pb-10 lg:pt-20 lg:pb-14 ${className}`}>
      <p className="eyebrow text-mute">{eyebrow}</p>
      <h1 className="mt-5 max-w-4xl font-serif text-headline font-light text-balance">{title}</h1>
      {lede && <div className="mt-6 max-w-[var(--container-prose)] text-lede text-charcoal">{lede}</div>}
    </header>
  );
}
