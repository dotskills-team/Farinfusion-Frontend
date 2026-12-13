"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subTitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const DashboardPageHeader: React.FC<PageHeaderProps> = ({
  title,
  subTitle,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="my-8 animate-fadeIn">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        {/* Title and Subtitle */}
        <div className="space-y-2 flex-1">
          {/* Title with gradient accent */}
          <div className="flex items-center gap-3">
            <div className="h-8 w-1.5 rounded-full bg-linear-to-b from-amber-400 to-gray-800" />
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
              {title}
            </h1>
          </div>

          {/* Subtitle */}
          {subTitle && (
            <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed pl-4">
              {subTitle}
            </p>
          )}
        </div>

        {/* Action Button */}
        {actionLabel && onAction && (
          <Button
            onClick={onAction}
            className="hover:cursor-pointer shrink-0 gap-2 rounded-xl bg-linear-to-r from-amber-400 to-amber-500 font-semibold text-gray-800 shadow-lg shadow-amber-500/30 hover:from-amber-500 hover:to-amber-600 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" />
            {actionLabel}
          </Button>
        )}
      </div>
    </div>
  );
};

export default DashboardPageHeader;
