"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

import { ICategory } from "@/types";

const CategoryListClient = ({ categories }: { categories: ICategory[] }) => {

  const [api, setApi] = useState<CarouselApi>();

  // ✅ Auto Scroll Logic
  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 2000); // 2 sec

    return () => clearInterval(interval);
  }, [api]);

  return (
    <section className="container max-w-352 mx-auto px-5 py-5 sm:py-10 w-full">
      {/* Heading */}
      <div className="text-center mb-8 ">
        <h2 className="text-2xl sm:text-3xl font-bold uppercase  heading-animate">
          <span className="">Signature Categories</span>
        </h2>
        <p className="mt-2 text-sm sm:text-base font-semibold text-[#1e2a38]">
          Everything you need for healthy, glowing skin.
        </p>
      </div>

      {/* Carousel */}
      <div className="relative">
        <Carousel
          setApi={setApi} // ✅ important
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-3">
            {categories.map((cat) => (
              <CarouselItem
                key={cat._id}
                className="pl-3 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-[14.2%]"
              >
                <Link href={`/shop?category=${cat.slug}`}>
                  <div className="group relative rounded-2xl overflow-hidden bg-[#2d3748] cursor-pointer hover:scale-[1.03] transition-transform duration-300 shadow-md">
                    <div className="bg-[#f5dfc8] aspect-[3/2.8] relative flex items-center justify-center overflow-hidden">
                      <Image
                        src={cat.image}
                        alt={cat.title}
                        fill
                        sizes="(min-width: 1408px) 200px, (min-width: 1280px) 15vw, (min-width: 1024px) 20vw, (min-width: 768px) 25vw, (min-width: 640px) 33vw, 50vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="bg-[#2d3748] py-3 px-2 text-center">
                      <p className="text-white text-[13px] font-bold truncate">
                        {cat.title}
                      </p>
                    </div>
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="left-0  bg-[#1e2a38] hover:bg-[#c9a227] text-white border-none" />
          <CarouselNext className="right-0  bg-[#1e2a38] hover:bg-[#c9a227] text-white border-none" />
        </Carousel>
      </div>
    </section>
  );
};

export default CategoryListClient;
