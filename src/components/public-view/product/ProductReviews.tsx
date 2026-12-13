"use client";

import { useState } from "react";
import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useGetProductReviewsQuery } from "@/redux/features/review/review.api";

const PAGE_SIZE = 6;

const Stars = ({ rating, className = "h-4 w-4" }: { rating: number; className?: string }) => (
  <div className="flex gap-0.5" role="img" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        aria-hidden="true"
        className={cn(
          className,
          star <= Math.round(rating) ? "fill-[#e1c55c] text-[#e1c55c]" : "fill-gray-300/40 text-gray-300/60",
        )}
      />
    ))}
  </div>
);

/** Approved reviews of one product. Renders nothing when it has none. */
const ProductReviews = ({ productId }: { productId: string }) => {
  const { currentData } = useGetProductReviewsQuery(productId);
  const [visible, setVisible] = useState(PAGE_SIZE);

  // currentData, not data: never show the previous product's reviews while loading
  const reviews = currentData?.data ?? [];

  if (!reviews.length) return null;

  const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const breakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((review) => Math.round(review.rating) === star).length,
  }));

  return (
    <section className="bg-[#faf7ef] py-10 sm:py-14 dark:bg-slate-900/60">
      <div className="container mx-auto px-4 sm:px-5">
        <header className="mb-8 text-center sm:mb-10">
          <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#a8862a]">
            <span className="h-px w-8 bg-[#c9a63a]" />
            Real Reviews
            <span className="h-px w-8 bg-[#c9a63a]" />
          </p>
          <h2 className="mt-3 font-serif text-3xl text-[#1e2a38] sm:text-4xl dark:text-white">
            What Our <em className="text-[#a8862a]">Customers</em> Say
          </h2>
        </header>

        <div className="grid items-start gap-5 lg:grid-cols-[18rem_1fr] lg:gap-8">
          {/* Rating summary */}
          <div className="rounded-3xl bg-linear-to-br from-[#26364a] to-[#16202c] p-6 text-white shadow-xl shadow-slate-900/15 lg:sticky lg:top-28">
            <div className="flex flex-col items-center">
              <p className="font-serif text-6xl leading-none">{average.toFixed(1)}</p>
              <div className="mt-3">
                <Stars rating={average} className="h-5 w-5" />
              </div>
              <p className="mt-2 text-sm text-slate-300">
                Based on {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
              </p>
            </div>

            <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
              {breakdown.map(({ star, count }) => (
                <li key={star} className="flex items-center gap-3 text-xs text-slate-300">
                  <span className="flex w-7 items-center gap-1">
                    {star}
                    <Star aria-hidden="true" className="h-3 w-3 fill-[#e1c55c] text-[#e1c55c]" />
                  </span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <span
                      className="block h-full rounded-full bg-[#e1c55c]"
                      style={{ width: `${(count / reviews.length) * 100}%` }}
                    />
                  </span>
                  <span className="w-6 text-right tabular-nums">{count}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Reviews */}
          <div>
            <div className="grid gap-4 md:grid-cols-2">
              {reviews.slice(0, visible).map((review) => (
                <article
                  key={review._id}
                  className="relative flex flex-col rounded-3xl bg-white p-6 shadow-[0_20px_50px_-30px_rgba(30,42,56,0.35)] ring-1 ring-[#1e2a38]/5 transition-transform duration-300 hover:-translate-y-1 dark:bg-slate-900 dark:ring-white/10"
                >
                  <Quote aria-hidden="true" className="absolute right-5 top-5 h-8 w-8 fill-[#e1c55c]/20 text-[#e1c55c]/30" />
                  <Stars rating={review.rating} />
                  <p className="mt-4 whitespace-pre-line wrap-break-word text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                    {review.reviewText}
                  </p>

                  {review.reviewImage && (
                    <a
                      href={review.reviewImage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative mt-4 block h-44 overflow-hidden rounded-2xl bg-slate-50 dark:bg-slate-800"
                    >
                      <Image
                        src={review.reviewImage}
                        alt={`Photo from ${review.customerName}`}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-contain"
                      />
                    </a>
                  )}

                  <div className="mt-auto flex items-center gap-3 pt-5">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1e2a38] font-serif text-lg uppercase text-[#e1c55c]"
                    >
                      {Array.from(review.customerName.trim())[0]}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-[#1e2a38] dark:text-white">
                        {review.customerName}
                      </p>
                      <p className="text-xs text-slate-400">
                        {new Date(review.createdAt).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {reviews.length > visible && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setVisible((count) => count + PAGE_SIZE)}
                  className="cursor-pointer rounded-full bg-[#1e2a38] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#a8862a]"
                >
                  Show More Reviews
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductReviews;
