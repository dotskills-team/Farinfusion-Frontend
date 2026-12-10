import { BestSellingProductsClient } from "./BestSellingProductsClient";
import { getHomeProducts } from "./homeProducts";

export default async function BestSellingProducts() {
  const products = await getHomeProducts("isBestSelling=true&limit=500");

  return <BestSellingProductsClient products={products ?? []} />;
}
