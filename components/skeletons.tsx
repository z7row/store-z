export function ProductCardSkeleton() {
  return (
    <div>
      <div className="aspect-square w-full animate-pulse bg-cloud" />
      <div className="mt-3 h-4 w-3/4 animate-pulse bg-cloud" />
      <div className="mt-2 h-3 w-1/2 animate-pulse bg-cloud" />
      <div className="mt-2.5 h-4 w-1/3 animate-pulse bg-cloud" />
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-x-2 gap-y-8 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function ProductsPageSkeleton() {
  return (
    <div className="container-store py-6 md:py-10">
      <div className="h-3 w-40 animate-pulse bg-cloud" />
      <div className="mt-4 h-9 w-48 animate-pulse bg-cloud" />
      <div className="mt-2 h-3 w-24 animate-pulse bg-cloud" />
      <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr]">
        <div className="hidden space-y-4 lg:block">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="h-24 animate-pulse bg-cloud" />
          ))}
        </div>
        <ProductGridSkeleton count={9} />
      </div>
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <div>
      <div className="h-[62vh] min-h-[430px] w-full animate-pulse bg-cloud" />
      <div className="container-store py-10">
        <div className="h-7 w-48 animate-pulse bg-cloud" />
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="aspect-[4/5] animate-pulse bg-cloud"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkeletonProductDetail() {
  return (
    <div className="container-store animate-pulse py-6 md:py-10">
      <div className="h-3 w-56 bg-cloud" />
      <div className="mt-5 grid gap-8 lg:grid-cols-2">
        <div className="aspect-square w-full bg-cloud" />
        <div className="space-y-4">
          <div className="h-3 w-20 bg-cloud" />
          <div className="h-8 w-3/4 bg-cloud" />
          <div className="h-5 w-32 bg-cloud" />
          <div className="h-4 w-full bg-cloud" />
          <div className="h-4 w-5/6 bg-cloud" />
          <div className="mt-6 flex gap-2">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-10 w-12 rounded-full bg-cloud" />
            ))}
          </div>
          <div className="h-12 w-full rounded-full bg-cloud" />
        </div>
      </div>
    </div>
  );
}
