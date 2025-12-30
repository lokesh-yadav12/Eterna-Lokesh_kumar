"use client";

import { memo } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";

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
    <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-[#9ca3af] uppercase tracking-wide">
      {canSort ? (
        <button
          onClick={() => onSort(sortKey)}
          className="flex items-center gap-1.5 hover:text-[#e8eaed] transition-colors"
        >
          {label}
          {isSorted ? (
            sortOrder === "asc" ? (
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={2.5} />
            ) : (
              <ArrowDown className="w-3.5 h-3.5" strokeWidth={2.5} />
            )
          ) : (
            <ArrowUpDown className="w-3.5 h-3.5 opacity-40" strokeWidth={2} />
          )}
        </button>
      ) : (
        label
      )}
    </th>
  );
});

TableHeader.displayName = "TableHeader";
