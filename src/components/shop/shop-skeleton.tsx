/** Static shell for the shop while URL-driven filters resolve. */
export function ShopSkeleton() {
  return (
    <div aria-hidden="true" className="container-site animate-pulse">
      <div className="flex gap-8 border-b border-line pb-3">
        {["w-8", "w-16", "w-14", "w-16"].map((width) => (
          <div key={width} className={`h-3 ${width} bg-stone`} />
        ))}
      </div>
      <div className="flex justify-between py-8">
        <div className="h-4 w-40 bg-stone" />
        <div className="h-4 w-24 bg-stone" />
      </div>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="hidden space-y-4 lg:col-span-3 lg:block">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="h-4 w-3/4 bg-stone" />
          ))}
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-14 sm:gap-x-6 lg:col-span-9 lg:grid-cols-3 lg:gap-x-8">
          {Array.from({ length: 6 }, (_, index) => (
            <li key={index}>
              <div className="aspect-[4/5] bg-stone" />
              <div className="mt-4 h-4 w-2/3 bg-stone" />
              <div className="mt-2 h-3 w-1/3 bg-stone" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
