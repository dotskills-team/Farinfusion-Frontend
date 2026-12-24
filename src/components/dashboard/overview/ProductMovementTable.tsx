"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ImageIcon, Truck } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import {
  useGetProductMovementQuery,
  type ProductMetric,
} from "@/redux/features/dashboard/dashboard.api";
import { StockBadge } from "./StockBadge";
import { TablePager } from "./TablePager";

const ITEMS_PER_PAGE = 10;

const METRICS: { key: ProductMetric; label: string; note: string }[] = [
  { key: "sent", label: "Sent to Courier", note: "by courier booking date" },
  { key: "sold", label: "Sold", note: "every order placed, by order date" },
  { key: "pending", label: "Pending", note: "by order date" },
  { key: "confirmed", label: "Confirmed", note: "by confirm date" },
  { key: "inTransit", label: "In Transit", note: "of sent to courier" },
  { key: "completed", label: "Completed", note: "by delivery date" },
  { key: "partial", label: "Partial", note: "by delivery date" },
  { key: "cancelled", label: "Cancelled", note: "by cancel date" },
  { key: "noResponse", label: "No Response", note: "by order date" },
  { key: "waiting", label: "Waiting For Stock", note: "by order date" },
];

const HEAD =
  "text-[10px] font-bold uppercase tracking-widest text-amber-700/60 dark:text-amber-500/60";

interface ProductMovementTableProps {
  /** The page's date filter; all time is shown when it is empty. */
  dateFrom?: Date;
  dateTo?: Date;
  dateLabel?: string | null;
}

export function ProductMovementTable({
  dateFrom,
  dateTo,
  dateLabel,
}: ProductMovementTableProps) {
  const [metric, setMetric] = useState<ProductMetric>("sent");
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching, isError } = useGetProductMovementQuery({
    from: dateFrom?.toISOString(),
    to: dateTo?.toISOString(),
  });

  const active = METRICS.find((m) => m.key === metric)!;
  const summary = data?.data?.summary;

  const rows = useMemo(
    () =>
      (data?.data?.products ?? [])
        .filter((p) => p.totals[metric])
        .sort((a, b) => b.totals[metric]!.units - a.totals[metric]!.units),
    [data, metric],
  );

  const totalPages = Math.max(1, Math.ceil(rows.length / ITEMS_PER_PAGE));
  // A new date can leave fewer pages than the one being viewed.
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;

  // Sent and sold are always side by side; other statuses add their column.
  const columns = METRICS.filter(
    ({ key }) => key === "sent" || key === "sold" || key === metric,
  );

  return (
    <div className="dash-card overflow-hidden rounded-2xl border border-gray-200/80 bg-white dark:border-gray-700/60 dark:bg-gray-900">
      <div className="space-y-3 border-b border-gray-100 px-5 py-4 dark:border-gray-800">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-gray-900 dark:text-gray-50">
              Product Movement
            </p>
            <p className="mt-0.5 text-xs text-gray-400 dark:text-gray-500">
              {active.label} units per product, {active.note}
              <span className="ml-1.5 inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-400">
                {dateLabel ?? "All time"}
              </span>
            </p>
          </div>
          <Truck className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
        </div>

        <div className="flex flex-wrap gap-2">
          {METRICS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === metric}
              onClick={() => {
                setMetric(key);
                setPage(1);
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                key === metric
                  ? "border-amber-500 bg-amber-500 text-white"
                  : "border-gray-200 bg-gray-50 text-gray-600 hover:border-amber-300 hover:text-amber-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:text-amber-400",
              )}
            >
              {label}
              <span className="tabular-nums opacity-80">
                {(summary?.[key]?.units ?? 0).toLocaleString()}
              </span>
            </button>
          ))}
        </div>

        {summary && (
          <p className="text-xs text-gray-500 dark:text-gray-400">
            <b className="tabular-nums">{summary[metric].units.toLocaleString()}</b> units of{" "}
            <b className="tabular-nums">{rows.length}</b> products in{" "}
            <b className="tabular-nums">{summary[metric].orders.toLocaleString()}</b> orders,
            worth{" "}
            <b className="tabular-nums">
              ৳{summary[metric].amount.toLocaleString()}
            </b>
          </p>
        )}
      </div>

      {rows.length === 0 ? (
        <p className="py-14 text-center text-sm text-gray-400 dark:text-gray-500">
          {isLoading
            ? "Loading products…"
            : isError
              ? "Failed to load products."
              : `No ${active.label.toLowerCase()} products for this period`}
        </p>
      ) : (
        <ScrollArea
          className={cn("w-full transition-opacity", isFetching && "opacity-60")}
        >
          <Table>
            <TableHeader>
              <TableRow className="border-b border-amber-100/80 bg-amber-50/40 hover:bg-amber-50/40 dark:border-amber-900/20 dark:bg-amber-900/5">
                <TableHead className={cn(HEAD, "w-8 pl-5")}>#</TableHead>
                <TableHead className={cn(HEAD, "min-w-56")}>Product</TableHead>
                {columns.map(({ key, label }) => (
                  <TableHead key={key} className={cn(HEAD, "text-center")}>
                    {label}
                  </TableHead>
                ))}
                <TableHead className={cn(HEAD, "text-center")}>
                  Orders
                </TableHead>
                <TableHead className={cn(HEAD, "text-center")}>
                  Stock Now
                </TableHead>
                <TableHead className={cn(HEAD, "pr-5 text-right")}>
                  Amount
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.slice(start, start + ITEMS_PER_PAGE).map((product, i) => (
                <TableRow
                  key={product.productId}
                  className="border-b border-gray-100/80 hover:bg-amber-50/20 dark:border-gray-800/60 dark:hover:bg-amber-900/5"
                >
                  <TableCell className="pl-5 text-xs font-bold text-gray-400">
                    {start + i + 1}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
                        {product.image ? (
                          <Image
                            src={product.image}
                            alt=""
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        ) : (
                          <ImageIcon className="h-4 w-4 text-gray-300" />
                        )}
                      </div>
                      <p
                        className="max-w-72 truncate text-sm font-semibold text-gray-900 dark:text-gray-50"
                        title={product.title}
                      >
                        {product.title}
                      </p>
                    </div>
                  </TableCell>
                  {columns.map(({ key }) => (
                    <TableCell
                      key={key}
                      className={cn(
                        "text-center tabular-nums",
                        key === metric
                          ? "text-sm font-bold text-amber-700 dark:text-amber-400"
                          : "text-xs text-gray-500 dark:text-gray-400",
                      )}
                    >
                      {product.totals[key]?.units ?? 0}
                    </TableCell>
                  ))}
                  <TableCell className="text-center text-xs tabular-nums text-gray-600 dark:text-gray-300">
                    {product.totals[metric]!.orders}
                  </TableCell>
                  <TableCell className="text-center">
                    <StockBadge stock={product.availableStock} />
                  </TableCell>
                  <TableCell className="pr-5 text-right font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                    ৳{product.totals[metric]!.amount.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      )}

      <TablePager
        page={currentPage}
        pageSize={ITEMS_PER_PAGE}
        total={rows.length}
        noun="products"
        onChange={setPage}
      />
    </div>
  );
}
