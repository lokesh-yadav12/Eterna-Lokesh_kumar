"use client";

import { memo, useState } from "react";
import { Token } from "@/types/token";
import { Badge } from "@/components/atoms/Badge";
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
    <tr className="border-b border-gray-800 hover:bg-gray-900/50 transition-colors">
      <td className="px-2 sm:px-4 py-2 sm:py-3">
        <div className="flex items-center gap-1 sm:gap-2">
          <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-[10px] sm:text-xs font-bold">
            {token.symbol.slice(0, 2)}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1 sm:gap-2">
              <span className="font-medium text-gray-100 text-xs sm:text-sm truncate">{token.symbol}</span>
              {token.isVerified && (
                <Tooltip>
                  <TooltipTrigger>
                    <Shield className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-400 flex-shrink-0" />
                  </TooltipTrigger>
                  <TooltipContent>Verified Token</TooltipContent>
                </Tooltip>
              )}
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <button className="text-[10px] sm:text-xs text-gray-500 hover:text-gray-400 transition-colors truncate max-w-[100px] sm:max-w-none text-left">
                  {token.address}
                </button>
              </PopoverTrigger>
              <PopoverContent>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Token Details</div>
                  <div className="text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Address:</span>
                      <span className="font-mono">{token.address}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Holders:</span>
                      <span>{formatNumber(token.holders)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Risk Score:</span>
                      <span className={token.riskScore > 70 ? "text-red-400" : "text-green-400"}>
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
      <td className="px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm">
        <PriceCell price={token.price} previousPrice={previousPrice} />
      </td>
      <td className="px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm">
        <PercentageChange value={token.priceChange24h} />
      </td>
      <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-300 text-xs sm:text-sm hidden sm:table-cell">
        ${formatNumber(token.volume24h)}
      </td>
      <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-300 text-xs sm:text-sm hidden md:table-cell">
        ${formatNumber(token.marketCap)}
      </td>
      <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-300 text-xs sm:text-sm hidden lg:table-cell">
        ${formatNumber(token.liquidity)}
      </td>
      {token.bondingProgress !== undefined && (
        <td className="px-2 sm:px-4 py-2 sm:py-3 hidden xl:table-cell">
          <div className="flex items-center gap-2">
            <ProgressBar value={token.bondingProgress} className="w-16 sm:w-20" />
            <span className="text-xs text-gray-400">{token.bondingProgress.toFixed(0)}%</span>
          </div>
        </td>
      )}
      <td className="px-2 sm:px-4 py-2 sm:py-3">
        <div className="flex items-center gap-1 sm:gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => onQuickBuy(token)}
                className="p-1.5 sm:p-2 rounded-lg bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 transition-colors"
              >
                <Zap className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent>Quick Buy</TooltipContent>
          </Tooltip>
          {token.riskScore > 70 && (
            <Tooltip>
              <TooltipTrigger>
                <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4 text-red-400" />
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
