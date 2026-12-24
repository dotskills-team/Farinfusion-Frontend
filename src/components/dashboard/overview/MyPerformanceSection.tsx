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
}

export function MyPerformanceSection({
  performance,
  dateLabel,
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
      note: "by confirm date",
    },
    {
      key: "COMPLETED",
      label: "Completed",
      icon: CheckCircle2,
      count: performance.completedOrders,
      note: "by delivery date",
    },
    {
      key: "PARTIAL",
      label: "Partial",
      icon: Layers,
      count: performance.partialOrders,
      note: "by delivery date",
    },
    {
      key: "CANCELLED",
      label: "Cancelled",
      icon: XCircle,
      count: performance.cancelledOrders,
      note: "by cancel date",
    },
  ];

  // Staff on a fixed salary have no commission to show.
  const hasCommission = performance.commissionPerOrder > 0;

  return (
    <div className="space-y-4">
      <p className="text-xs text-gray-400 dark:text-gray-500">
        Showing performance for{" "}
        <span className="font-semibold text-amber-600 dark:text-amber-400">{dateLabel ?? "All time"}</span>
      </p>
      <div
        className={cn(
          "grid grid-cols-2 gap-4",
          hasCommission ? "lg:grid-cols-5" : "lg:grid-cols-4",
        )}
      >
        <StatCard
          label="Total Orders"
          value={performance.totalOrders}
          sub="Created by you"
          icon={ShoppingBag}
          tone="gold"
        />
        <StatCard
          label="Revenue"
          value={`৳${performance.revenue.toLocaleString()}`}
          icon={TrendingUp}
          tone="emerald"
          sub="Delivered & partial"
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
        {hasCommission && (
          <StatCard
            label="Commission"
            value={`৳${performance.totalCommission.toLocaleString()}`}
            icon={TrendingUp}
            tone="rose"
            sub={`৳${performance.commissionPerOrder} per delivered or partial order`}
          />
        )}
      </div>
      <StatusBreakdownGrid items={statusItems} total={performance.totalOrders} />
    </div>
  );
}