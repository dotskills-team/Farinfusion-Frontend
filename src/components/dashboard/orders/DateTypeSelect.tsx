"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export type DateType =
  | "created"
  | "confirmed"
  | "courierAssigned"
  | "pickedUp"
  | "delivered"
  | "partial"
  | "cancelled"
  | "hold"
  | "noResponse";

export const DATE_TYPES: { value: DateType; label: string; dot: string }[] = [
  { value: "created", label: "Order Date", dot: "bg-slate-400" },
  { value: "confirmed", label: "Confirmed At", dot: "bg-emerald-500" },
  { value: "courierAssigned", label: "Courier Assigned", dot: "bg-sky-500" },
  { value: "pickedUp", label: "Picked Up", dot: "bg-cyan-500" },
  { value: "delivered", label: "Delivered At", dot: "bg-blue-500" },
  { value: "partial", label: "Partial Delivered", dot: "bg-pink-500" },
  { value: "cancelled", label: "Cancelled At", dot: "bg-red-500" },
  { value: "hold", label: "On Hold At", dot: "bg-amber-500" },
  { value: "noResponse", label: "No Response At", dot: "bg-rose-500" },
];

export const getDateType = (value: DateType) =>
  DATE_TYPES.find((type) => type.value === value);

/** Picks which of the order's dates the date range applies to. */
export function DateTypeSelect({
  value,
  onChange,
}: {
  value: DateType;
  onChange: (type: DateType) => void;
}) {
  const active = getDateType(value);

  return (
    <Select value={value} onValueChange={(v) => onChange(v as DateType)}>
      <SelectTrigger
        aria-label="Date type"
        className="h-10 w-40 gap-1.5 rounded-none border-0 border-r border-gray-200 bg-transparent text-xs font-semibold text-gray-600 shadow-none focus:ring-0 dark:border-gray-700 dark:text-gray-400"
      >
        <div className="flex min-w-0 items-center gap-1.5">
          <span
            className={cn("h-1.5 w-1.5 shrink-0 rounded-full", active?.dot)}
          />
          <span className="truncate">{active?.label}</span>
        </div>
      </SelectTrigger>
      {/* The trigger has no SelectValue, which the default position needs. */}
      <SelectContent position="popper" className="rounded-xl">
        {DATE_TYPES.map((type) => (
          <SelectItem
            key={type.value}
            value={type.value}
            className="cursor-pointer text-sm"
          >
            <div className="flex items-center gap-2">
              <span className={cn("h-2 w-2 rounded-full", type.dot)} />
              {type.label}
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
