"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CustomerFavoriteProductCard } from "./CustomerFavoriteProductCard";
import { IProduct } from "@/types";
import { AnalyticsEvents } from "@/lib/analytics";

export default function CustomerFavoritesClient({
  products,
}: {
  products: IProduct[];
}) {
  const autoplay = useRef(
    Autoplay({
      delay: 4500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      playOnInit: true,
    }),
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: false,
      skipSnaps: false,
      containScroll: "trimSnaps",
    },
    [autoplay.current],
  );

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!products.length) return;

    AnalyticsEvents.viewItemList({
      products,
      listId: "home_products",
      listName: "Home Products",
    });
  }, [products]);

  useEffect(() => {
    if (!emblaApi) return;

    emblaApi.reInit();

    autoplay.current.play();
  }, [emblaApi, products]);

  return (
    <section className="bg-[#EEEE]">
      <div className="container mx-auto max-w-352 md:px-0 px-4 py-5 sm:py-10">
        {/* Heading */}
        <div className="text-center mb-8">
          <h3 className="text-2xl sm:text-3xl font-bold uppercase heading-animate">
            OUR CUSTOMER FAVORITE PRODUCT
          </h3>

          <p className="text-sm sm:text-[15px] font-bold text-gray-900">
            Top-rated skincare essentials loved by our customers.
          </p>
        </div>

        {/* Wrapper */}
        <div
          className="rounded-2xl p-4 sm:p-6 relative"
          style={{ border: "2px solid #e1c55c" }}
        >
          {/* Prev */}
          <button
            onClick={scrollPrev}
            className="absolute left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-30
              w-9 h-9 rounded-full bg-white shadow-md border border-gray-200
              flex items-center justify-center
              hover:bg-[#e1c55c] hover:border-[#e1c55c] hover:text-white
              transition-all duration-200"
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Next */}
          <button
            onClick={scrollNext}
            className="absolute right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-30
              w-9 h-9 rounded-full bg-white shadow-md border border-gray-200
              flex items-center justify-center
              hover:bg-[#e1c55c] hover:border-[#e1c55c] hover:text-white
              transition-all duration-200"
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>

          {/* Carousel */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-3">
              {products.length > 0 ? (
                products.map((product, index) => (
                  <div
                    key={product._id}
                    className="flex-[0_0_50%] sm:flex-[0_0_33.333%] md:flex-[0_0_25%] lg:flex-[0_0_20%]"
                  >
                    <CustomerFavoriteProductCard
                      product={product}
                      index={index}
                    />
                  </div>
                ))
              ) : (
                <div className="w-full py-10 text-center text-gray-500">
                  No favorite products available
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
