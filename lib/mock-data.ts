import { Token, TokenCategory } from "@/types/token";

const tokenNames = [
  "PEPE", "DOGE", "SHIB", "BONK", "WIF", "FLOKI", "MEME", "WOJAK",
  "CHAD", "MOON", "ROCKET", "DIAMOND", "APE", "FROG", "CAT", "DUCK"
];

const generateToken = (category: TokenCategory, index: number): Token => {
  const basePrice = Math.random() * 10;
  const now = Date.now();
  
  return {
    id: `${category}-${index}`,
    name: `${tokenNames[index % tokenNames.length]} ${category.toUpperCase()}`,
    symbol: tokenNames[index % tokenNames.length],
    address: `${Math.random().toString(36).substring(2, 15)}...${Math.random().toString(36).substring(2, 6)}`,
    price: basePrice,
    priceChange24h: (Math.random() - 0.5) * 100,
    volume24h: Math.random() * 1000000,
    marketCap: Math.random() * 10000000,
    liquidity: Math.random() * 500000,
    holders: Math.floor(Math.random() * 10000),
    bondingProgress: category === "final" ? 85 + Math.random() * 14 : category === "new" ? Math.random() * 50 : undefined,
    createdAt: now - Math.random() * 86400000,
    migratedAt: category === "migrated" ? now - Math.random() * 3600000 : undefined,
    isVerified: Math.random() > 0.7,
    riskScore: Math.floor(Math.random() * 100),
  };
};

export const generateMockTokens = (category: TokenCategory, count: number = 20): Token[] => {
  return Array.from({ length: count }, (_, i) => generateToken(category, i));
};

export const updateTokenPrice = (token: Token): Token => {
  const priceChange = (Math.random() - 0.5) * 0.1;
  return {
    ...token,
    price: token.price * (1 + priceChange),
    priceChange24h: token.priceChange24h + priceChange * 10,
  };
};
