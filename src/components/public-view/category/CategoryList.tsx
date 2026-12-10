import { ICategory } from "@/types";
import { unstable_rethrow } from "next/navigation";
import CategoryListClient from "./CategoryListClient";

async function getCategories(): Promise<ICategory[] | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/category/all-categories`,
      { cache: "no-store" },
    );

    if (!res.ok) return null;

    const data = await res.json();

    // Only what the cards read; client component props end up in the HTML.
    return ((data?.data || []) as ICategory[]).map(
      ({ _id, title, slug, image }) =>
        ({ _id, title, slug, image }) as ICategory,
    );
  } catch (error) {
    // Let Next.js signals (e.g. "this route is dynamic") through.
    unstable_rethrow(error);
    console.error("Failed to fetch categories:", error);
    return null;
  }
}

export default async function CategoryList() {
  const categories = await getCategories();

  if (!categories) {
    return (
      <div className="text-center py-10 text-red-500">
        Failed to load categories
      </div>
    );
  }

  return <CategoryListClient categories={categories} />;
}
