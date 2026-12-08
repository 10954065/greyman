/** Layout-matched placeholder so streaming the product never shifts the page. */
export function ProductSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse lg:grid lg:grid-cols-12 lg:gap-x-10 lg:pt-6">
      <div className="aspect-[4/5] bg-stone lg:col-span-7 lg:ml-[var(--spacing-gutter)] lg:aspect-square" />
      <div className="container-site space-y-5 pt-8 lg:col-span-5 lg:px-0 lg:pt-0 lg:pr-[var(--spacing-gutter)]">
        <div className="h-3 w-24 bg-stone" />
        <div className="mt-10 h-12 w-2/3 bg-stone" />
        <div className="h-4 w-1/2 bg-stone" />
        <div className="h-6 w-28 bg-stone" />
        <div className="grid grid-cols-5 gap-2 pt-8">
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="h-12 bg-stone" />
          ))}
        </div>
        <div className="h-12 bg-stone" />
      </div>
    </div>
  );
}
