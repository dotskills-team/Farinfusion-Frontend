import { getHomeProducts } from "../home/homeProducts";
import ProductListClient from "./ProductListClient";

export default async function ProductList() {
  const products = await getHomeProducts("isFeatured=true");

  if (!products) {
    return (
      <p className="text-center text-red-500 py-10">
        Failed to load products 😢
      </p>
    );
  }

  return <ProductListClient products={products} />;
}
