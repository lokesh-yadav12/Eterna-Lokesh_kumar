export interface Token {
  id: string;
  name: string;
  symbol: string;
  address: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  marketCap: number;
  liquidity: number;
  holders: number;
  bondingProgress?: number;
  createdAt: number;
  migratedAt?: number;
  isVerified: boolean;
  riskScore: number;
}

export type TokenCategory = "new" | "final" | "migrated";

export interface TokenState {
  tokens: Record<TokenCategory, Token[]>;
  loading: boolean;
  error: string | null;
  sortBy: string;
  sortOrder: "asc" | "desc";
}
