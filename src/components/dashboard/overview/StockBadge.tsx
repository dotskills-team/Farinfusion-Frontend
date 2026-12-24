import { Badge } from "@/components/ui/badge";

export function StockBadge({ stock }: { stock: number }) {
  if (stock === 0)
    return (
      <Badge
        variant="outline"
        className="rounded-full border-red-200 bg-red-50 text-red-600 text-[10px] font-bold dark:border-red-900/40 dark:bg-red-900/10 dark:text-red-400"
      >
        Out of stock
      </Badge>
    );
  if (stock <= 5)
    return (
      <Badge
        variant="outline"
        className="rounded-full border-orange-200 bg-orange-50 text-orange-600 text-[10px] font-bold dark:border-orange-900/40 dark:bg-orange-900/10 dark:text-orange-400"
      >
        Low: {stock}
      </Badge>
    );
  return (
    <Badge
      variant="outline"
      className="rounded-full border-emerald-200 bg-emerald-50 text-emerald-700 text-[10px] font-bold dark:border-emerald-900/40 dark:bg-emerald-900/10 dark:text-emerald-400"
    >
      {stock}
    </Badge>
  );
}
