import ProductSkeleton from "./ProductSkeleton";

/** Placeholder for the best-selling section while its products load. */
export default function BestSellingSkeleton() {
  return (
    <section className="py-16 max-w-352 mx-auto">
      <div className="container mx-auto px-4">
        <div className="flex justify-center mb-10">
          <h2 className="px-4 py-2 text-xl md:text-3xl font-black uppercase tracking-wide">
            Our Best Selling Products
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={i === 3 ? "hidden xl:block" : undefined}>
              <ProductSkeleton />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
