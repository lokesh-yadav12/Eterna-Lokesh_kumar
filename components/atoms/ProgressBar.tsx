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
    <div className={cn("w-full bg-[#242b38] rounded-full h-1.5 overflow-hidden", className)}>
      <div
        className="bg-[#3b82f6] h-1.5 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
});

ProgressBar.displayName = "ProgressBar";
