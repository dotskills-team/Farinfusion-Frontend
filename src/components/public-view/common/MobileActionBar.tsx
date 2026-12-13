"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";

/**
 * Bottom bar that keeps a page's main action within thumb reach on small
 * screens. While it is shown, <body data-action-bar> tells the floating
 * "Shop with AI" button to move up out of its way.
 */
export default function MobileActionBar({
  className,
  children,
}: {
  /** Positioning: "fixed inset-x-0" or "sticky". */
  className?: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    document.body.dataset.actionBar = "";
    return () => {
      delete document.body.dataset.actionBar;
    };
  }, []);

  return (
    <div
      className={cn(
        "bottom-[var(--bottom-nav,0px)] z-40 flex items-center gap-3 border-t border-gray-200 bg-white px-3 py-2.5 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] lg:hidden",
        className,
      )}
    >
      {children}
    </div>
  );
}
