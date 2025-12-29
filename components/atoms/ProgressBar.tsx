"use client";

import { memo } from "react";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  className?: string;
}

export const ProgressBar = memo(({ value, className }: ProgressBarProps) => {
  const percentage = Math.min(Math.max(value, 0), 100);

  return (
    <div className={cn("w-full bg-gray-800 rounded-full h-2", className)}>
      <div
        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
});

ProgressBar.displayName = "ProgressBar";
