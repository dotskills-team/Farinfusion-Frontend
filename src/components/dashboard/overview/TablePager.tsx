import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TablePagerProps {
  page: number;
  pageSize: number;
  total: number;
  /** What the rows are, e.g. "products". */
  noun: string;
  onChange: (page: number) => void;
}

/** Row range and page buttons; nothing when one page holds it all. */
export function TablePager({
  page,
  pageSize,
  total,
  noun,
  onChange,
}: TablePagerProps) {
  const totalPages = Math.ceil(total / pageSize);
  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 dark:border-gray-800">
      <div className="text-xs text-gray-500 dark:text-gray-400">
        Showing {(page - 1) * pageSize + 1} to{" "}
        {Math.min(page * pageSize, total)} of {total} {noun}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          aria-label="Previous page"
          onClick={() => onChange(page - 1)}
          disabled={page === 1}
          className="h-8 w-8 p-0"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <div className="flex flex-wrap items-center gap-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <Button
              key={n}
              variant={page === n ? "default" : "outline"}
              size="sm"
              aria-current={page === n ? "page" : undefined}
              onClick={() => onChange(n)}
              className="h-8 min-w-8 text-xs"
            >
              {n}
            </Button>
          ))}
        </div>
        <Button
          variant="outline"
          size="sm"
          aria-label="Next page"
          onClick={() => onChange(page + 1)}
          disabled={page === totalPages}
          className="h-8 w-8 p-0"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
