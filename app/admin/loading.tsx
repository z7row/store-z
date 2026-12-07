export default function AdminLoading() {
  return (
    <div className="min-h-screen">
      <div className="border-b border-hairline-soft">
        <div className="container-store flex h-14 items-center">
          <div className="h-7 w-16 animate-pulse bg-cloud" />
        </div>
      </div>
      <div className="container-store py-8">
        <div className="h-7 w-40 animate-pulse bg-cloud" />
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-28 animate-pulse bg-cloud" />
          ))}
        </div>
        <div className="mt-8 h-10 w-64 animate-pulse rounded-full bg-cloud" />
        <div className="mt-5 h-72 animate-pulse bg-cloud" />
      </div>
    </div>
  );
}
