// import Navbar from "@/components/modules/Navbar";

import AnnouncementBar from "@/components/modules/AnnouncementBar";
import Navbar from "@/components/modules/Navbar";
import ReduxProvider from "@/providers/ReduxProvider";
import React from "react";
import NavbarMenu from "@/components/modules/NavbarMenu";
import FarinFusionFooter from "@/components/public-view/common/FarinFusionFooter";
import {TooltipProvider} from "@/components/ui/tooltip";
import ShopAssistantWidget from "@/components/shop-assistant/ShopAssistantWidget";
import MobileBottomNav from "@/components/public-view/common/MobileBottomNav";


export default async function CommonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // <ReduxProvider>
        <TooltipProvider>
            <AnnouncementBar />
            <Navbar />
            <NavbarMenu />
            <main className="storefront">{children}</main>
            <FarinFusionFooter />
            <MobileBottomNav />
            <ShopAssistantWidget />
            {/* </UserProvider> */}
        </TooltipProvider>
    // </ReduxProvider>
  );
}
