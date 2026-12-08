type DemoNoteProps = {
  children?: string;
  className?: string;
};

/**
 * Discreet, always-visible label marking illustrative data. The concept must
 * never present invented prices or stock as Greyman's real offer.
 */
export function DemoNote({
  children = "Demo pricing and availability, for presentation only",
  className = "",
}: DemoNoteProps) {
  return (
    <p className={`flex items-center gap-2 text-micro uppercase text-mute ${className}`}>
      <span aria-hidden="true" className="inline-block size-1 rounded-full bg-mute" />
      {children}
    </p>
  );
}
