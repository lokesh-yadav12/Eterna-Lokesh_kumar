"use client";

import { memo, useCallback, useMemo, useState } from "react";
import { Token, TokenCategory } from "@/types/token";
import { TokenRow } from "@/components/molecules/TokenRow";
import { TableHeader } from "@/components/molecules/TableHeader";
import { TableSkeleton } from "@/components/molecules/TableSkeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { formatPrice, formatNumber } from "@/lib/utils";

interface TokenTableProps {
  tokens: Token[];
  category: TokenCategory;
  loading?: boolean;
  error?: string | null;
}

export const TokenTable = memo(({ tokens = [], category, loading, error }: TokenTableProps) => {
  const [sortKey, setSortKey] = useState<string>("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);

  const handleSort = useCallback((key: string) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("desc");
    }
  }, [sortKey, sortOrder]);

  const sortedTokens = useMemo(() => {
    return [...tokens].sort((a, b) => {
      const aVal = a[sortKey as keyof Token];
      const bVal = b[sortKey as keyof Token];
      
      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
      }
      
      return 0;
    });
  }, [tokens, sortKey, sortOrder]);

  const handleQuickBuy = useCallback((token: Token) => {
    setSelectedToken(token);
  }, []);

  if (loading) {
    return <TableSkeleton rows={10} columns={category === "migrated" ? 7 : 8} />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64 text-red-400">
        Error loading tokens: {error}
      </div>
    );
  }

  if (!loading && sortedTokens.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400">
        No tokens found
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead className="bg-gray-900/50">
            <tr>
              <TableHeader label="Token" />
              <TableHeader
                label="Price"
                sortKey="price"
                currentSort={sortKey}
                sortOrder={sortOrder}
                onSort={handleSort}
              />
              <TableHeader
                label="24h %"
                sortKey="priceChange24h"
                currentSort={sortKey}
                sortOrder={sortOrder}
                onSort={handleSort}
              />
              <TableHeader
                label="Volume"
                sortKey="volume24h"
                currentSort={sortKey}
                sortOrder={sortOrder}
                onSort={handleSort}
              />
              <TableHeader
                label="Market Cap"
                sortKey="marketCap"
                currentSort={sortKey}
                sortOrder={sortOrder}
                onSort={handleSort}
              />
              <TableHeader
                label="Liquidity"
                sortKey="liquidity"
                currentSort={sortKey}
                sortOrder={sortOrder}
                onSort={handleSort}
              />
              {category !== "migrated" && (
                <TableHeader
                  label="Progress"
                  sortKey="bondingProgress"
                  currentSort={sortKey}
                  sortOrder={sortOrder}
                  onSort={handleSort}
                />
              )}
              <TableHeader label="Actions" />
            </tr>
          </thead>
          <tbody>
            {sortedTokens.map((token) => (
              <TokenRow key={token.id} token={token} onQuickBuy={handleQuickBuy} />
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={!!selectedToken} onOpenChange={(open) => !open && setSelectedToken(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Quick Buy - {selectedToken?.symbol}</DialogTitle>
          </DialogHeader>
          {selectedToken && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-gray-400">Price</div>
                  <div className="font-medium">{formatPrice(selectedToken.price)}</div>
                </div>
                <div>
                  <div className="text-gray-400">Market Cap</div>
                  <div className="font-medium">${formatNumber(selectedToken.marketCap)}</div>
                </div>
                <div>
                  <div className="text-gray-400">Liquidity</div>
                  <div className="font-medium">${formatNumber(selectedToken.liquidity)}</div>
                </div>
                <div>
                  <div className="text-gray-400">Holders</div>
                  <div className="font-medium">{formatNumber(selectedToken.holders)}</div>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-800">
                <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-medium hover:opacity-90 transition-opacity">
                  Buy Now
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
});

TokenTable.displayName = "TokenTable";
