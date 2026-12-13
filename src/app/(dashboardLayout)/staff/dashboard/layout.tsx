"use client";

import { DashboardContent } from "@/components/dashboard/DashboardContent";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useGlobalBarcodeScanner } from "@/hooks/useGlobalBarcodeScanner";

function GlobalScanner() {
  useGlobalBarcodeScanner();
  return null;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider className="dashboard">
      <GlobalScanner />
      <DashboardContent>
        {children}
      </DashboardContent>
    </SidebarProvider>
  );
}
