import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const TONES = {
  gold: { tile: "from-amber-400 to-amber-600 shadow-amber-500/35", glow: "bg-amber-400" },
  navy: { tile: "from-gray-700 to-gray-900 shadow-gray-800/35", glow: "bg-gray-500" },
  emerald: { tile: "from-emerald-400 to-emerald-600 shadow-emerald-500/35", glow: "bg-emerald-400" },
  sky: { tile: "from-sky-400 to-sky-600 shadow-sky-500/35", glow: "bg-sky-400" },
  violet: { tile: "from-violet-400 to-violet-600 shadow-violet-500/35", glow: "bg-violet-400" },
  teal: { tile: "from-teal-400 to-teal-600 shadow-teal-500/35", glow: "bg-teal-400" },
  rose: { tile: "from-rose-400 to-rose-600 shadow-rose-500/35", glow: "bg-rose-400" },
  red: { tile: "from-red-500 to-red-700 shadow-red-500/35", glow: "bg-red-400" },
} as const;

export function StatCard({
  label,
  value,
  icon: Icon,
  tone,
  sub,
  trend,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  tone: keyof typeof TONES;
  sub?: string;
  trend?: string;
}) {
  const { tile, glow } = TONES[tone];

  return (
    <div
      className="dash-card group relative overflow-hidden rounded-2xl border border-gray-200/70 bg-white px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg dark:border-gray-700/60 dark:bg-gray-900"
    >
      <div
        className={cn(
          "pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-15 blur-2xl transition-opacity duration-300 group-hover:opacity-30",
          glow,
        )}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p
            className="text-[10px] font-bold uppercase tracking-widest text-gray-500"
          >
            {label}
          </p>
          <p
            className="mt-1 text-2xl font-bold tabular-nums leading-tight text-gray-900 dark:text-gray-50"
          >
            {value}
          </p>
          {sub && (
            <p className="mt-0.5 text-xs text-gray-400 dark:text-gray-500">
              {sub}
            </p>
          )}
          {trend && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <ArrowUpRight className="h-3 w-3" />
              {trend}
            </p>
          )}
        </div>
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6",
            tile,
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
