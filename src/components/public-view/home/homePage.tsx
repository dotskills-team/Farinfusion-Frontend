import { Suspense } from "react";
import BestSellingSkeleton from "./BestSellingSkeleton";
import CategoryListSkeleton from "./CategoryListSkeleton";
import CustomerFavoritesSkeleton from "./CustomerFavoritesSkeleton";
import ProductListSkeleton from "./ProductListSkeleton";
import CategoryList from "@/components/public-view/category/CategoryList";
import ProductList from "@/components/public-view/product/ProductList";
import HeroSection from "@/components/home/HeroSection";
import CustomerFavorites from "../customerFavoriteProducts/CustomerFavorites";
import ProductBlog from "./ProductBlog";
import { ReviewsCarousel } from "./ReviewCarousel";
import BestSellingProducts from "./BestSellingProducts";
import ProductVerificationSection from "@/components/dashboard/product-verification/ProductVerificationSection";

const HomePage = () => {
  return (
    <div className={""}>
      <HeroSection />
      <div className={"space-y-5"}>
        <Suspense fallback={<CategoryListSkeleton />}>
          <CategoryList />
        </Suspense>
        <Suspense fallback={<CustomerFavoritesSkeleton />}>
          <CustomerFavorites />
        </Suspense>
        <Suspense fallback={<ProductListSkeleton />}>
          <ProductList />
        </Suspense>
        <div id="best-selling">
          {/* Streams in when its data arrives; the rest of the page doesn't wait. */}
          <Suspense fallback={<BestSellingSkeleton />}>
            <BestSellingProducts />
          </Suspense>
        </div>
        <ProductVerificationSection />
        <ReviewsCarousel />
        <div id="special-beauty-deal">{/* <OfferProduct /> */}</div>
        <ProductBlog />
      </div>
    </div>
  );
};

export default HomePage;
