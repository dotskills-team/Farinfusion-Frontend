/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { useUserInfoQuery } from "@/redux/features/auth/auth.api";
import { usePathname } from "next/navigation";
import Image from "next/image";
import type { UserRole } from "@/lib/permissions";
import { buildSidebarItems } from "./user/buildSidebar";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import { useMenuHover } from "./useMenuHover";

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const { data, isLoading, isError } = useUserInfoQuery(undefined);

  const { isMobile, setOpenMobile } = useSidebar();

  const { moveTo, hide, highlight } = useMenuHover();

  const handleLinkClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
        Loading sidebar...
      </div>
    );
  }

  if (isError || !data?.data?.role) {
    return (
      <div className="flex items-center justify-center h-full text-red-500 text-sm">
        Failed to load user info
      </div>
    );
  }

  const userRole = (data?.data?.role as UserRole) || "MODERATOR";
  const customPermissions = (data?.data?.permissions as any[]) || undefined;

  const sidebarItems = buildSidebarItems(userRole, customPermissions);

  return (
    <Sidebar {...props}>
      <SidebarHeader className="border-b border-sidebar-border px-4 py-4">
        <Link href="/" onClick={handleLinkClick}>
          <Image
            src={"/assets/FRN-Logo-scaled.webp"}
            alt="Farin Fusion Logo"
            width={1600}
            height={300}
            quality={90}
            className="h-auto w-full"
            priority
          />
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <ScrollArea className="max-h-[90vh] pr-2">
          <SidebarGroup>
            <SidebarGroupLabel className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
              {userRole === "ADMIN" ? "Admin Panel" : `${userRole} Access`}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu
                className="relative"
                onPointerLeave={hide}
              >
                <li
                  {...highlight}
                  className={`${highlight.className} inset-x-0 top-px h-9 rounded-lg bg-sidebar-accent`}
                />
                {sidebarItems.map((item, idx) => {
                  const isActive = pathname === item.href;
                  return (
                    <SidebarMenuItem
                      key={idx}
                      data-nav={item.id}
                      className="py-px"
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse")
                          moveTo(event.currentTarget);
                      }}
                    >
                      <SidebarMenuButton
                        asChild
                        className={`h-9 rounded-lg px-3 transition-all duration-200 ${
                          isActive
                            ? "bg-linear-to-r from-amber-400 to-amber-500 font-semibold text-gray-800 shadow-md shadow-black/25 hover:text-gray-800 active:text-gray-800"
                            : "text-sidebar-foreground hover:translate-x-0.5 hover:bg-transparent [&>svg]:text-amber-400"
                        }`}
                      >
                        {item.href === "#logout" ? (
                          <button
                            onClick={handleLinkClick}
                            className="w-full flex items-center gap-2"
                            type="button"
                            title={item.description}
                          >
                            {item.icon}
                            <span>{item.title}</span>
                          </button>
                        ) : (
                          <Link
                            href={item.href}
                            onClick={handleLinkClick}
                            className="w-full flex items-center gap-2"
                            title={item.description}
                          >
                            {item.icon}
                            <span>{item.title}</span>
                          </Link>
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <ScrollBar orientation="vertical" />
        </ScrollArea>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}