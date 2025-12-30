"use client";

import { memo } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger";
  className?: string;
}

export const Badge = memo(({ children, variant = "default", className }: BadgeProps) => {
  const variants = {
    default: "bg-[#242b38] text-[#9ca3af] border border-[#2d3748]",
    success: "bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20",
    warning: "bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/20",
    danger: "bg-[#ef4444]/10 text-[#ef4444] border border-[#ef4444]/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
});

Badge.displayName = "Badge";
