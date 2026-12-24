"use client";

import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { STATUS_TONE, type StatusToneKey } from "@/lib/dashboard-theme";

export interface StatusBreakdownItem {
  key: StatusToneKey;
  label: string;
  icon: LucideIcon;
  count: number;
  /** Replaces the share of total, for counts taken over other orders. */
  note?: string;
}

interface StatusBreakdownGridProps {
  items: StatusBreakdownItem[];
  total: number;
}

export function StatusBreakdownGrid({ items, total }: StatusBreakdownGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {items.map(({ key, label, icon: Icon, count, note }) => {
        const tone = STATUS_TONE[key];
        const percent = total > 0 ? Math.round((count / total) * 100) : 0;
        return (
          <div
            key={key}
            className={cn(
              "relative overflow-hidden rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
              tone.card,
            )}
          >
            <div className={cn("absolute inset-x-0 top-0 h-1", tone.dot)} />
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                {label}
              </p>
              <Icon className={cn("h-4 w-4", tone.text)} />
            </div>
            <p className={cn("text-2xl font-bold tabular-nums", tone.text)}>{count}</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-200/70 dark:bg-gray-700">
              <div
                className={cn("h-full rounded-full transition-all duration-700", tone.dot)}
                style={{ width: `${Math.min(percent, 100)}%` }}
              />
            </div>
            <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-500">
              {note ?? `${percent}% of total`}
            </p>
          </div>
        );
      })}
    </div>
  );
}
