import ProductSkeleton from "./ProductSkeleton";

/** Placeholder for the featured products section while its products load. */
export default function ProductListSkeleton() {
  return (
    <div className="container mx-auto px-5 py-5 sm:py-10">
      <div className="flex items-center justify-between py-5 mb-6">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
        </div>
        <div className="h-10 w-32 bg-gray-200 dark:bg-gray-700 rounded-md animate-pulse" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
