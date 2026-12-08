import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "outline" | "light" | "text";

const BASE =
  "group/btn inline-flex min-h-12 items-center justify-center gap-3 px-8 text-label font-medium uppercase tracking-[0.2em] transition-[background-color,color,border-color,opacity] duration-500 ease-luxe disabled:opacity-40";

const VARIANTS: Record<Variant, string> = {
  solid: "bg-ink text-ivory hover:bg-charcoal border border-ink",
  outline: "border border-ink text-ink hover:bg-ink hover:text-ivory",
  light: "border border-ivory/80 text-ivory hover:bg-ivory hover:text-ink",
  text: "min-h-0 px-0 text-ink link-draw pb-1",
};

export function buttonClasses(variant: Variant = "solid", className = ""): string {
  return `${BASE} ${VARIANTS[variant]} ${className}`.trim();
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant = "solid", className, children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...rest}>
      {children}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant };

export function Button({ variant = "solid", className, type = "button", children, ...rest }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, className)} {...rest}>
      {children}
    </button>
  );
}
