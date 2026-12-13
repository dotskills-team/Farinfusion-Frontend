// One color per order status, shared by badges, cards and charts in the dashboard.
// Class names are written out in full so Tailwind can find them.

export const STATUS_TONE = {
  PENDING: {
    hex: "#c9a63a",
    dot: "bg-amber-500",
    text: "text-amber-700 dark:text-amber-400",
    card: "border-amber-200 bg-linear-to-br from-amber-50 to-white dark:border-amber-900/30 dark:from-amber-900/10 dark:to-transparent",
    badge: "border-amber-200 bg-amber-100 text-amber-800 dark:border-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  },
  CONFIRMED: {
    hex: "#10b981",
    dot: "bg-emerald-500",
    text: "text-emerald-700 dark:text-emerald-400",
    card: "border-emerald-200 bg-linear-to-br from-emerald-50 to-white dark:border-emerald-900/30 dark:from-emerald-900/10 dark:to-transparent",
    badge: "border-emerald-200 bg-emerald-100 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
  },
  COMPLETED: {
    hex: "#0d9488",
    dot: "bg-teal-500",
    text: "text-teal-700 dark:text-teal-400",
    card: "border-teal-200 bg-linear-to-br from-teal-50 to-white dark:border-teal-900/30 dark:from-teal-900/10 dark:to-transparent",
    badge: "border-teal-200 bg-teal-100 text-teal-700 dark:border-teal-800 dark:bg-teal-900/30 dark:text-teal-400",
  },
  SENT_TO_COURIER: {
    hex: "#1e2a38",
    dot: "bg-gray-800",
    text: "text-gray-800 dark:text-gray-200",
    card: "border-gray-300 bg-linear-to-br from-gray-100 to-white dark:border-gray-700 dark:from-gray-800 dark:to-transparent",
    badge: "border-gray-300 bg-gray-100 text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200",
  },
  COURIERASSIGNED: {
    hex: "#0ea5e9",
    dot: "bg-sky-500",
    text: "text-sky-700 dark:text-sky-400",
    card: "border-sky-200 bg-linear-to-br from-sky-50 to-white dark:border-sky-900/30 dark:from-sky-900/10 dark:to-transparent",
    badge: "border-sky-200 bg-sky-100 text-sky-700 dark:border-sky-800 dark:bg-sky-900/30 dark:text-sky-400",
  },
  IN_TRANSIT: {
    hex: "#8b5cf6",
    dot: "bg-violet-500",
    text: "text-violet-700 dark:text-violet-400",
    card: "border-violet-200 bg-linear-to-br from-violet-50 to-white dark:border-violet-900/30 dark:from-violet-900/10 dark:to-transparent",
    badge: "border-violet-200 bg-violet-100 text-violet-700 dark:border-violet-800 dark:bg-violet-900/30 dark:text-violet-400",
  },
  NO_RESPONSE: {
    hex: "#f43f5e",
    dot: "bg-rose-500",
    text: "text-rose-700 dark:text-rose-400",
    card: "border-rose-200 bg-linear-to-br from-rose-50 to-white dark:border-rose-900/30 dark:from-rose-900/10 dark:to-transparent",
    badge: "border-rose-200 bg-rose-100 text-rose-700 dark:border-rose-800 dark:bg-rose-900/30 dark:text-rose-400",
  },
  CANCELLED: {
    hex: "#dc2626",
    dot: "bg-red-600",
    text: "text-red-700 dark:text-red-400",
    card: "border-red-200 bg-linear-to-br from-red-50 to-white dark:border-red-900/30 dark:from-red-900/10 dark:to-transparent",
    badge: "border-red-200 bg-red-100 text-red-700 dark:border-red-800 dark:bg-red-900/30 dark:text-red-400",
  },
  PARTIAL: {
    hex: "#ec4899",
    dot: "bg-pink-500",
    text: "text-pink-700 dark:text-pink-400",
    card: "border-pink-200 bg-linear-to-br from-pink-50 to-white dark:border-pink-900/30 dark:from-pink-900/10 dark:to-transparent",
    badge: "border-pink-200 bg-pink-100 text-pink-700 dark:border-pink-800 dark:bg-pink-900/30 dark:text-pink-400",
  },
} as const;

export type StatusToneKey = keyof typeof STATUS_TONE;
