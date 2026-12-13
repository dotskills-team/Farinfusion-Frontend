"use client";

import { ShoppingBag, TrendingUp, Clock, CheckCircle2, XCircle, Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatCard } from "./StatCard";
import type { IDashboardOverview } from "@/types/dashboard-overview";
import { StatusBreakdownGrid, StatusBreakdownItem } from "./StatusBreakdownGrid";

type MyPerformance = NonNullable<IDashboardOverview["myPerformance"]>;

interface MyPerformanceSectionProps {
  performance: MyPerformance;
  dateLabel?: string | null;
  /** optional per-order commission rate from the staff member's own profile */
  commissionRate?: number;
}

export function MyPerformanceSection({
  performance,
  dateLabel,
  commissionRate,
}: MyPerformanceSectionProps) {
  const statusItems: StatusBreakdownItem[] = [
    {
      key: "PENDING",
      label: "Pending",
      icon: Clock,
      count: performance.pendingOrders,
    },
    {
      key: "CONFIRMED",
      label: "Confirmed",
      icon: CheckCircle2,
      count: performance.confirmedOrders,
    },
    {
      key: "COMPLETED",
      label: "Completed",
      icon: CheckCircle2,
      count: performance.completedOrders,
    },
    {
      key: "PARTIAL",
      label: "Partial",
      icon: Layers,
      count: performance.partialOrders,
    },
    {
      key: "CANCELLED",
      label: "Cancelled",
      icon: XCircle,
      count: performance.cancelledOrders,
    },
  ];

  const estimatedCommission =
    commissionRate !== undefined ? commissionRate * performance.completedOrders : undefined;

  return (
    <div className="space-y-4">
      {dateLabel && (
        <p className="text-xs text-gray-400 dark:text-gray-500">
          Showing performance for{" "}
          <span className="font-semibold text-amber-600 dark:text-amber-400">{dateLabel}</span>
        </p>
      )}
      <div
        className={cn(
          "grid grid-cols-2 gap-4",
          estimatedCommission !== undefined ? "lg:grid-cols-5" : "lg:grid-cols-4",
        )}
      >
        <StatCard
          label="Total Orders"
          value={performance.totalOrders}
          icon={ShoppingBag}
          tone="gold"
        />
        <StatCard
          label="Revenue"
          value={`৳${performance.revenue.toLocaleString()}`}
          icon={TrendingUp}
          tone="emerald"
          sub="Confirmed & completed"
        />
        <StatCard
          label="Completed"
          value={performance.completedOrders}
          icon={CheckCircle2}
          tone="teal"
        />
        <StatCard
          label="Pending"
          value={performance.pendingOrders}
          icon={Clock}
          tone="sky"
        />
        {estimatedCommission !== undefined && (
          <StatCard
            label="Est. Commission"
            value={`৳${estimatedCommission.toLocaleString()}`}
            icon={TrendingUp}
            tone="rose"
            sub="Based on completed orders"
          />
        )}
      </div>
      <StatusBreakdownGrid items={statusItems} total={performance.totalOrders} />
    </div>
  );
}