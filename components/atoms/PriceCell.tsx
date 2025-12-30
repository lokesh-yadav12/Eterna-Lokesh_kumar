"use client";

import { memo, useEffect, useState } from "react";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface PriceCellProps {
  price: number;
  previousPrice?: number;
}

export const PriceCell = memo(({ price, previousPrice }: PriceCellProps) => {
  const [flashColor, setFlashColor] = useState<string>("");

  useEffect(() => {
    if (previousPrice !== undefined && previousPrice !== price) {
      setFlashColor(price > previousPrice ? "text-[#10b981]" : "text-[#ef4444]");
      const timer = setTimeout(() => setFlashColor(""), 600);
      return () => clearTimeout(timer);
    }
  }, [price, previousPrice]);

  return (
    <span
      className={cn(
        "font-mono text-sm font-medium transition-colors duration-600",
        flashColor || "text-[#e8eaed]"
      )}
    >
      {formatPrice(price)}
    </span>
  );
});

PriceCell.displayName = "PriceCell";
