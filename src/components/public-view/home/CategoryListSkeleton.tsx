import CategorySkeleton from "./CategorySkeleton";

/** Placeholder for the categories section while its data loads. */
export default function CategoryListSkeleton() {
  return (
    <section className="container mx-auto px-5 py-5 sm:py-10 w-full">
      <div className="text-center mb-8">
        <div className="h-8 w-64 bg-gray-200 dark:bg-gray-700 rounded mx-auto mb-3 animate-pulse" />
        <div className="h-5 w-96 max-w-full bg-gray-200 dark:bg-gray-700 rounded mx-auto animate-pulse" />
      </div>

      <div className="flex gap-3 -ml-3 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="pl-3 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-[14.2%] shrink-0"
          >
            <CategorySkeleton />
          </div>
        ))}
      </div>
    </section>
  );
}
