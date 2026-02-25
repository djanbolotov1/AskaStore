export function ProductsListSkeleton() {
  return (
    <div className="grid grid-cols-4 gap-6 p-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="animate-pulse border p-4 rounded space-y-3">
          <div className="h-60 bg-gray-200 rounded" />
          <div className="h-4 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-200 rounded w-1/2" />
        </div>
      ))}
    </div>
  );
}
