"use client";

import { Badge } from "@/components/ui/badge";
import { STATUS_TONE } from "@/lib/dashboard-theme";
import type { OrderStatus, DeliveryStatus } from "@/types/orders";
import {
  CheckCircle,
  Clock,
  XCircle,
  Truck,
  Package,
  AlertCircle,
  Eye,
  Pause,
  FileCheck,
  ArrowRightCircle,
  PhoneMissed,
  BoxesIcon,
} from "lucide-react";

interface OrderStatusBadgeProps {
  status: OrderStatus | DeliveryStatus;
  type?: "order" | "delivery";
}

const orderStatusStyles: Record<string, string> = {
  CONFIRMED: STATUS_TONE.CONFIRMED.badge,
  PENDING: STATUS_TONE.PENDING.badge,
  COMPLETED: STATUS_TONE.COMPLETED.badge,
  CANCELLED: STATUS_TONE.CANCELLED.badge,
  PARTIAL: STATUS_TONE.PARTIAL.badge,
  NO_RESPONSE: STATUS_TONE.NO_RESPONSE.badge,
  WAITING_FOR_STOCK: STATUS_TONE.CANCELLED.badge,
};

const deliveryStatusStyles: Record<string, string> = {
  // Final states
  DELIVERED: STATUS_TONE.CONFIRMED.badge,
  CANCELLED: STATUS_TONE.CANCELLED.badge,
  FAILED: STATUS_TONE.CANCELLED.badge,

  // In-progress states
  IN_TRANSIT: STATUS_TONE.IN_TRANSIT.badge,
  COURIERASSIGNED: STATUS_TONE.COURIERASSIGNED.badge,
  PICKED_UP:
    "bg-cyan-100 text-cyan-700 border-cyan-200 dark:bg-cyan-900/30 dark:text-cyan-400 dark:border-cyan-800",
  IN_REVIEW:
    "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800",

  // Partial/Special states
  PARTIAL: STATUS_TONE.PARTIAL.badge,
  HOLD: "bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800",
  PENDING: STATUS_TONE.PENDING.badge,

  // Initial states
  NOT_SHIPPED:
    "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800/50 dark:text-slate-400 dark:border-slate-700",
};

const fallbackStyle =
  "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800/50 dark:text-slate-400 dark:border-slate-700";

const orderIcons: Record<string, React.ReactNode> = {
  CONFIRMED: <CheckCircle className="h-3 w-3" />,
  PENDING: <Clock className="h-3 w-3" />,
  COMPLETED: <CheckCircle className="h-3 w-3" />,
  CANCELLED: <XCircle className="h-3 w-3" />,
  PARTIAL: <AlertCircle className="h-3 w-3" />,
  NO_RESPONSE: <PhoneMissed className="h-3 w-3" />,
  WAITING_FOR_STOCK: <BoxesIcon className="h-3 w-3" />,
};

const deliveryIcons: Record<string, React.ReactNode> = {
  // Final states
  DELIVERED: <CheckCircle className="h-3 w-3" />,
  CANCELLED: <XCircle className="h-3 w-3" />,
  FAILED: <XCircle className="h-3 w-3" />,

  // In-progress states
  COURIERASSIGNED: <ArrowRightCircle className="h-3 w-3" />,
  IN_TRANSIT: <Truck className="h-3 w-3" />,
  PICKED_UP: <Package className="h-3 w-3" />,
  IN_REVIEW: <Eye className="h-3 w-3" />,

  // Partial/Special states
  PARTIAL: <AlertCircle className="h-3 w-3" />,
  HOLD: <Pause className="h-3 w-3" />,
  PENDING: <Clock className="h-3 w-3" />,

  // Initial states
  NOT_SHIPPED: <FileCheck className="h-3 w-3" />,
};

const formatStatusLabel = (status: string) => {
  const customLabels: Record<string, string> = {
    COURIERASSIGNED: "Courier Assigned",
    IN_TRANSIT: "In Transit",
    PICKED_UP: "Picked UP",
    IN_REVIEW: "In Review",
    NOT_SHIPPED: "Not Shipped",
    NO_RESPONSE: "No Response",
    WAITING_FOR_STOCK: "Waiting For Stock",
  };

  return customLabels[status] || status.replace(/_/g, " ");
};

export function OrderStatusBadge({
  status,
  type = "order",
}: OrderStatusBadgeProps) {
  const colorClass =
    type === "order"
      ? (orderStatusStyles[status] ?? fallbackStyle)
      : (deliveryStatusStyles[status] ?? fallbackStyle);

  const icon =
    type === "order"
      ? (orderIcons[status] ?? null)
      : (deliveryIcons[status] ?? null);

  const label = formatStatusLabel(status);

  return (
    <Badge
      variant="outline"
      className={`flex items-center gap-1.5 border font-medium ${colorClass}`}
    >
      {icon}
      <span>{label}</span>
    </Badge>
  );
}
