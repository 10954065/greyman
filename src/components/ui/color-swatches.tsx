import type { ColorOption } from "@/types/catalog";

type ColorSwatchesProps = {
  colors: readonly ColorOption[];
  activeId?: string;
  className?: string;
};

/** Small, non-interactive colourway indicator for product tiles. */
export function ColorSwatches({ colors, activeId, className = "" }: ColorSwatchesProps) {
  if (colors.length < 2) return null;
  const names = colors.map((color) => color.name).join(", ");
  return (
    <ul className={`flex items-center gap-1.5 ${className}`} aria-label={`Available in ${names}`}>
      {colors.map((color) => (
        <li key={color.id}>
          <span
            className={`block size-2.5 rounded-full border ${
              color.id === activeId ? "border-ink ring-1 ring-ink ring-offset-2 ring-offset-ivory" : "border-ink/20"
            }`}
            style={{ backgroundColor: color.swatch }}
            title={color.name}
          />
        </li>
      ))}
    </ul>
  );
}
