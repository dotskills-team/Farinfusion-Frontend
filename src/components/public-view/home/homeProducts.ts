import { IProduct } from "@/types";
import { unstable_rethrow } from "next/navigation";

type Named = {
  _id?: string;
  title?: string;
  slug?: string;
  image?: unknown;
};

const pickNamed = (n?: Named | null) =>
  n ? { _id: n._id, title: n.title, slug: n.slug, image: n.image } : n;

/**
 * Keeps only what the cards, quick view, wishlist and analytics events read.
 * Everything passed to a client component is written into the page's HTML, and
 * the full product records (descriptions etc.) made the home page several times
 * larger.
 */
const toCardProduct = (p: IProduct): IProduct => {
  const extra = p as IProduct & {
    quantity?: number;
    ratings?: number;
    status?: string;
  };

  return {
    _id: p._id,
    slug: p.slug,
    title: p.title,
    images: p.images,
    price: p.price,
    discountPrice: p.discountPrice,
    category: Array.isArray(p.category)
      ? p.category.map((c) => pickNamed(c as Named))
      : p.category,
    brand: pickNamed(p.brand as Named | undefined),
    availableStock: p.availableStock,
    quantity: extra.quantity,
    ratings: extra.ratings,
    status: extra.status,
  } as unknown as IProduct;
};

/**
 * Server-side product list for a home page section. A failed request returns
 * `null` so that one section cannot take the whole page down.
 */
export async function getHomeProducts(
  query: string,
): Promise<IProduct[] | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/product/all-products?${query}`,
      { cache: "no-store" },
    );

    if (!res.ok) return null;

    const data = await res.json();

    return ((data?.data || []) as IProduct[]).map(toCardProduct);
  } catch (error) {
    // Let Next.js signals (e.g. "this route is dynamic") through.
    unstable_rethrow(error);
    console.error(`Failed to fetch home products (${query}):`, error);
    return null;
  }
}
