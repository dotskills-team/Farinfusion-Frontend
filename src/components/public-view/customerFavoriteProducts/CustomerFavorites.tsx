import { getHomeProducts } from "../home/homeProducts";
import CustomerFavoritesClient from "./CustomerFavoritesClient";

export default async function CustomerFavorites() {
  const products = await getHomeProducts("isCusFavorite=true");

  return <CustomerFavoritesClient products={products ?? []} />;
}
