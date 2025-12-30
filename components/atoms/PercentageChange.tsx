"use client";

import { memo } from "react";
import { formatPercentage } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown } from "lucide-react";

interface PercentageChangeProps {
  value: number;
  showIcon?: boolean;
}

export const PercentageChange = memo(({ value, showIcon = true }: PercentageChangeProps) => {
  const isPositive = value >= 0;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-medium text-sm",
        isPositive ? "text-[#10b981]" : "text-[#ef4444]"
      )}
    >
      {showIcon && (
        isPositive ? (
          <ArrowUp className="w-3.5 h-3.5" strokeWidth={2.5} />
        ) : (
          <ArrowDown className="w-3.5 h-3.5" strokeWidth={2.5} />
        )
      )}
      {formatPercentage(value)}
    </span>
  );
});

PercentageChange.displayName = "PercentageChange";
