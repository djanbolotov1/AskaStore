export function ProductSkeleton() {
  return (
    <div className="p-6 flex gap-6 animate-pulse">
      <div className="w-1/3 h-80 bg-gray-200 rounded" />
      <div className="flex-1 space-y-4">
        <div className="h-8 bg-gray-200 rounded w-1/2" />
        <div className="h-6 bg-gray-200 rounded w-1/4" />
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-10 bg-gray-200 rounded w-32" />
      </div>
    </div>
  );
}
