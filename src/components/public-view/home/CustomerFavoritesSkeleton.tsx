import FavoriteProductSkeleton from "./FavoriteProductSkeleton";

/** Placeholder for the customer favorites section while its products load. */
export default function CustomerFavoritesSkeleton() {
  return (
    <section className="bg-[#EEEE]">
      <div className="container mx-auto max-w-352 md:px-0 px-4 py-5 sm:py-10">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold">OUR CUSTOMER FAVORITE PRODUCT</h3>
          <p className="text-sm sm:text-[15px] font-bold text-gray-900">
            Top-rated skincare essentials loved by our customers.
          </p>
        </div>

        <div
          className="rounded-2xl p-4 sm:p-6 overflow-hidden"
          style={{ border: "2px solid #e1c55c" }}
        >
          <div className="flex gap-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="flex-[0_0_50%] sm:flex-[0_0_33.333%] md:flex-[0_0_25%] lg:flex-[0_0_20%]"
              >
                <FavoriteProductSkeleton />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
