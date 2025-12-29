import { useQuery } from "@tanstack/react-query";
import { TokenCategory } from "@/types/token";
import { generateMockTokens } from "@/lib/mock-data";

export const useTokenData = (category: TokenCategory) => {
  return useQuery({
    queryKey: ["tokens", category],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return generateMockTokens(category, 20);
    },
    staleTime: 30000,
    refetchInterval: 60000,
  });
};
