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
      setFlashColor(price > previousPrice ? "text-green-400" : "text-red-400");
      const timer = setTimeout(() => setFlashColor(""), 500);
      return () => clearTimeout(timer);
    }
  }, [price, previousPrice]);

  return (
    <span
      className={cn(
        "font-mono transition-colors duration-500",
        flashColor || "text-gray-100"
      )}
    >
      {formatPrice(price)}
    </span>
  );
});

PriceCell.displayName = "PriceCell";
