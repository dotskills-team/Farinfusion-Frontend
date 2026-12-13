
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { ShoppingCart } from "lucide-react";
import { addToCart } from "@/redux/slices/CartSlice";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { IProduct } from "@/types";
import { AnalyticsEvents } from "@/lib/analytics";

export function BestSellingProductsClient({
  products,
}: {
  products: IProduct[];
}) {
  const router = useRouter();
  const dispatch = useDispatch();

  const bestSellingProducts = products;

  if (!bestSellingProducts?.length) return null;

  const handleProductClick = (product: IProduct, index: number) => {
    AnalyticsEvents.selectItem({
      product,
      index,
      listId: "home_products",
      listName: "Home Products",
    });
    router.push(`/product/${product.slug}`);
  };

  const handleAddToCart = (product: IProduct) => {
    AnalyticsEvents.addToCart({ ...product, quantity: 1 });
    dispatch(
      addToCart({
        _id: product._id ?? "",
        slug: product.slug ?? "",
        title: product.title ?? "",
        price: product.price ?? 0,
        discountPrice: product.discountPrice ?? 0,
        images: product.images ?? [],
        availableStock: product.availableStock ?? 0,
        quantity: 1,
      }),
    );
    toast.success(`${product.title} added to cart!`);
  };

  const ProductCard = ({
    product,
    index,
  }: {
    product: IProduct;
    index: number;
  }) => (
    <div
      onClick={() => handleProductClick(product, index)}
      className="flex h-full cursor-pointer flex-col bg-white rounded-xl overflow-hidden border hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-square">
        <Image
          src={product.images?.[0]}
          alt={product.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <h3 className="line-clamp-2 font-semibold text-sm">
          {product.title}
        </h3>

        <p className="text-xs text-gray-500 mt-1 line-clamp-1">
          {product.category?.map((c) => c.title).join(", ")}
        </p>

        {/* mt-auto lines up price and button across cards in a row. */}
        <div className="mt-auto pt-3">
          {product.discountPrice ? (
            <div className="flex flex-wrap items-center gap-x-2">
              <span className="font-bold text-amber-600">
                ৳{product.discountPrice}
              </span>

              <span className="text-xs line-through text-gray-400">
                ৳{product.price}
              </span>
            </div>
          ) : (
            <span className="font-bold text-amber-600">
              ৳{product.price}
            </span>
          )}
        </div>

        {!product.availableStock || product.availableStock <= 0 ? (
          <button
            type="button"
            disabled
            onClick={(e) => e.stopPropagation()}
            className="mt-3 h-10 w-full cursor-not-allowed rounded-lg border border-red-300 bg-red-50 text-xs font-semibold text-red-500 sm:text-sm"
          >
            Out of Stock
          </button>
        ) : (
          <button
            type="button"
            onClick={(e) => {
              // The card itself opens the product page.
              e.stopPropagation();
              handleAddToCart(product);
            }}
            className="mt-3 flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#1e2a38] text-xs font-semibold text-white transition-colors hover:text-amber-400 active:scale-[0.98] sm:text-sm"
          >
            <ShoppingCart className="h-4 w-4" />
            Add To Cart
          </button>
        )}
      </div>
    </div>
  );

  return (
    <section className="py-6 sm:py-10 max-w-352 mx-auto">
      <div className="container mx-auto px-4">
        <div className="flex justify-center mb-10">
          <h2 className="text-center text-2xl sm:text-3xl font-bold uppercase heading-animate">
            Our Best Selling Products
          </h2>
        </div>

        {/* MOBILE: plain grid, no carousel */}
        <div className="grid grid-cols-2 gap-4 md:hidden">
          {bestSellingProducts.map((product, index) => (
            <ProductCard key={product._id} product={product} index={index} />
          ))}
        </div>

        {/* MD AND UP: carousel */}
        <div className="hidden md:block">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {bestSellingProducts.map((product, index) => (
                <CarouselItem
                  key={product._id}
                  className="md:basis-1/3 xl:basis-1/4"
                >
                  <ProductCard product={product} index={index} />
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious className="lg:-left-4 left-1" />
            <CarouselNext className="lg:-right-4 right-1" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}