
"use client";

import { useEffect } from "react";
import ProductCard from "@/components/public-view/common/ProductCard";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { IProduct } from "@/types";
import { AnalyticsEvents } from "@/lib/analytics";

const ProductListClient = ({ products }: { products: IProduct[] }) => {
  useEffect(() => {
    if (!products.length) return;

    AnalyticsEvents.viewItemList({
      products,
      listId: "home_products",
      listName: "Home Products",
    });
  }, [products]);

  return (
    <div className="container max-w-352 mx-auto px-5 py-5 sm:py-10 ">
      <div className={"flex items-center justify-between py-5"}>
        <div>
          <h3 className={"text-2xl sm:text-3xl font-bold uppercase heading-animate"}>
            Our Featured product
          </h3>
        </div>
        <div>
          <Link
            href={"/shop"}
            className={
              "inline-block text-[12px]  px-5 py-2 bg-[#1e2a38] text-white hover:bg-[#1e2a38] hover:text-amber-400" +
              " rounded-md"
            }
          >
            <span className={"flex items-center gap-1"}>
              ALL PRODUCTS <ArrowRightIcon className={"w-5 h-5"} />
            </span>
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {products.map((item, index) => (
          <ProductCard key={item?._id} index={index} product={item} />
        ))}
      </div>
    </div>
  );
};

export default ProductListClient;