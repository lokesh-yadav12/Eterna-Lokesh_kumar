"use client";

import { memo } from "react";
import { formatPercentage } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface PercentageChangeProps {
  value: number;
  showIcon?: boolean;
}

export const PercentageChange = memo(({ value, showIcon = true }: PercentageChangeProps) => {
  const isPositive = value >= 0;

  return (
    <span
      className={cn(
        "flex items-center gap-1 font-medium",
        isPositive ? "text-green-400" : "text-red-400"
      )}
    >
      {showIcon && (
        isPositive ? (
          <TrendingUp className="w-3 h-3" />
        ) : (
          <TrendingDown className="w-3 h-3" />
        )
      )}
      {formatPercentage(value)}
    </span>
  );
});

PercentageChange.displayName = "PercentageChange";
