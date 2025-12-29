"use client";

import { memo } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface TableHeaderProps {
  label: string;
  sortKey?: string;
  currentSort?: string;
  sortOrder?: "asc" | "desc";
  onSort?: (key: string) => void;
}

export const TableHeader = memo(({
  label,
  sortKey,
  currentSort,
  sortOrder,
  onSort,
}: TableHeaderProps) => {
  const isSorted = sortKey === currentSort;
  const canSort = sortKey && onSort;

  return (
    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
      {canSort ? (
        <button
          onClick={() => onSort(sortKey)}
          className="flex items-center gap-1 hover:text-gray-300 transition-colors"
        >
          {label}
          {isSorted ? (
            sortOrder === "asc" ? (
              <ArrowUp className="w-3 h-3" />
            ) : (
              <ArrowDown className="w-3 h-3" />
            )
          ) : (
            <ArrowUpDown className="w-3 h-3 opacity-50" />
          )}
        </button>
      ) : (
        label
      )}
    </th>
  );
});

TableHeader.displayName = "TableHeader";
