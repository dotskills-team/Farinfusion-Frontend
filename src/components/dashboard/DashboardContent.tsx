"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useUserInfoQuery } from "@/redux/features/auth/auth.api";
import {
  SidebarInset,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

import { AppSidebar } from "./app-sidebar";
import { ProfileDropdown } from "./ProfileDropdown";
import DashboardSkeleton from "./DashboardSkeleton";
import CalculatorWidget from "../calculator/CalculatorWidget";
import ScheduleCalendar from "../schedule/ScheduleCalender";

export const DashboardContent = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { isLoading } = useUserInfoQuery(undefined);
  const pathname = usePathname();
  const { setOpen } = useSidebar();

  const autoClosedRef = useRef(false);

  useEffect(() => {
    if (pathname === "/staff/dashboard/pos") {
      if (!autoClosedRef.current) {
        setOpen(false);
        autoClosedRef.current = true;
      }
    } else {
      autoClosedRef.current = false;
    }
  }, [pathname, setOpen]);

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <>
      <AppSidebar />

      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-2 border-b bg-white/75 px-4 shadow-sm shadow-gray-800/5 backdrop-blur-md after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-linear-to-r after:from-transparent after:via-amber-500 after:to-transparent">
          <SidebarTrigger className="-ml-1 size-9 rounded-lg border bg-white text-gray-800 shadow-xs" />

          <div className="flex items-center gap-2">
            <ScheduleCalendar />
            <CalculatorWidget />
            <ProfileDropdown />
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          {children}
        </div>
      </SidebarInset>
    </>
  );
};