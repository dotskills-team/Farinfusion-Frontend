"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardSkeleton() {
  return (
    <div className="flex h-screen w-full overflow-hidden">
      <aside className="hidden w-64 flex-col gap-4 bg-linear-to-b from-gray-800 to-gray-900 p-4 md:flex">
        <Skeleton className="mx-auto h-16 w-full rounded-md bg-white/10" />
        <div className="mt-4 flex flex-col gap-3">
          <Skeleton className="h-5 w-32 bg-white/10" />
          <Skeleton className="h-5 w-28 bg-white/10" />
          <Skeleton className="h-5 w-36 bg-white/10" />
          <Skeleton className="h-5 w-20 bg-white/10" />
        </div>
        <div className="mt-auto">
          <Skeleton className="mx-auto h-10 w-10 rounded-full bg-white/10" />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center gap-3 border-b bg-white px-4">
          <Skeleton className="h-6 w-6 rounded" />
          <Skeleton className="h-6 w-full" />
        </header>

        <main className="flex-1 p-6">
          <Skeleton className="h-full w-full rounded-xl" />
        </main>
      </div>
    </div>
  );
}
