"use client";

import { memo, useState } from "react";
import { Token } from "@/types/token";
import { PercentageChange } from "@/components/atoms/PercentageChange";
import { PriceCell } from "@/components/atoms/PriceCell";
import { ProgressBar } from "@/components/atoms/ProgressBar";
import { formatNumber } from "@/lib/utils";
import { Zap, Shield, AlertTriangle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface TokenRowProps {
  token: Token;
  onQuickBuy: (token: Token) => void;
}

export const TokenRow = memo(({ token, onQuickBuy }: TokenRowProps) => {
  const [previousPrice] = useState(token.price);

  return (
    <tr className="border-b border-[#2d3748] hover:bg-[#242b38]/50 transition-colors group">
      <td className="px-3 sm:px-4 py-3 sm:py-3.5">
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-[#3b82f6] to-[#2563eb] flex items-center justify-center text-[10px] sm:text-xs font-bold text-white shadow-sm">
            {token.symbol.slice(0, 2)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-semibold text-[#e8eaed] text-sm sm:text-[15px] truncate">{token.symbol}</span>
              {token.isVerified && (
                <Tooltip>
                  <TooltipTrigger>
                    <Shield className="w-3.5 h-3.5 text-[#3b82f6] flex-shrink-0" strokeWidth={2} />
                  </TooltipTrigger>
                  <TooltipContent>Verified Token</TooltipContent>
                </Tooltip>
              )}
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <button className="text-[10px] sm:text-xs text-[#6b7280] hover:text-[#9ca3af] transition-colors truncate max-w-[100px] sm:max-w-none text-left font-mono">
                  {token.address}
                </button>
              </PopoverTrigger>
              <PopoverContent>
                <div className="space-y-2.5">
                  <div className="text-sm font-semibold text-[#e8eaed]">Token Details</div>
                  <div className="text-xs space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[#9ca3af]">Address:</span>
                      <span className="font-mono text-[#e8eaed]">{token.address}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#9ca3af]">Holders:</span>
                      <span className="text-[#e8eaed] font-medium">{formatNumber(token.holders)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#9ca3af]">Risk Score:</span>
                      <span className={token.riskScore > 70 ? "text-[#ef4444] font-semibold" : "text-[#10b981] font-semibold"}>
                        {token.riskScore}/100
                      </span>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </td>
      <td className="px-3 sm:px-4 py-3 sm:py-3.5">
        <PriceCell price={token.price} previousPrice={previousPrice} />
      </td>
      <td className="px-3 sm:px-4 py-3 sm:py-3.5">
        <PercentageChange value={token.priceChange24h} />
      </td>
      <td className="px-3 sm:px-4 py-3 sm:py-3.5 text-[#9ca3af] text-sm hidden sm:table-cell font-medium">
        ${formatNumber(token.volume24h)}
      </td>
      <td className="px-3 sm:px-4 py-3 sm:py-3.5 text-[#9ca3af] text-sm hidden md:table-cell font-medium">
        ${formatNumber(token.marketCap)}
      </td>
      <td className="px-3 sm:px-4 py-3 sm:py-3.5 text-[#9ca3af] text-sm hidden lg:table-cell font-medium">
        ${formatNumber(token.liquidity)}
      </td>
      {token.bondingProgress !== undefined && (
        <td className="px-3 sm:px-4 py-3 sm:py-3.5 hidden xl:table-cell">
          <div className="flex items-center gap-2">
            <ProgressBar value={token.bondingProgress} className="w-20 sm:w-24" />
            <span className="text-xs text-[#9ca3af] font-medium min-w-[35px]">{token.bondingProgress.toFixed(0)}%</span>
          </div>
        </td>
      )}
      <td className="px-3 sm:px-4 py-3 sm:py-3.5">
        <div className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => onQuickBuy(token)}
                className="p-2 rounded-lg bg-[#f59e0b]/10 hover:bg-[#f59e0b]/20 text-[#f59e0b] transition-all border border-[#f59e0b]/20 hover:border-[#f59e0b]/30"
              >
                <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} fill="currentColor" />
              </button>
            </TooltipTrigger>
            <TooltipContent>Quick Buy</TooltipContent>
          </Tooltip>
          {token.riskScore > 70 && (
            <Tooltip>
              <TooltipTrigger>
                <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#ef4444]" strokeWidth={2} />
              </TooltipTrigger>
              <TooltipContent>High Risk Token</TooltipContent>
            </Tooltip>
          )}
        </div>
      </td>
    </tr>
  );
});

TokenRow.displayName = "TokenRow";
