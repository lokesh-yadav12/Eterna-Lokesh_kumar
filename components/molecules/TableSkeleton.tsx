"use client";

import { memo } from "react";
import { Skeleton } from "@/components/ui/skeleton";

interface TableSkeletonProps {
  rows?: number;
  columns?: number;
}

export const TableSkeleton = memo(({ rows = 10, columns = 7 }: TableSkeletonProps) => {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4 px-4">
          {Array.from({ length: columns }).map((_, j) => (
            <Skeleton
              key={j}
              className="h-12"
              style={{ width: j === 0 ? "200px" : "100px" }}
            />
          ))}
        </div>
      ))}
    </div>
  );
});

TableSkeleton.displayName = "TableSkeleton";
