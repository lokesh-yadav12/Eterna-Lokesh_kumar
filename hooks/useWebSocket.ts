import { useEffect, useCallback } from "react";
import { useAppDispatch } from "@/store/hooks";
import { updateToken } from "@/store/tokenSlice";
import { TokenCategory } from "@/types/token";
import { updateTokenPrice } from "@/lib/mock-data";

export const useWebSocket = (category: TokenCategory, tokens: any[]) => {
  const dispatch = useAppDispatch();

  const simulateWebSocket = useCallback(() => {
    if (tokens.length === 0) return;

    const randomToken = tokens[Math.floor(Math.random() * tokens.length)];
    const updatedToken = updateTokenPrice(randomToken);
    
    dispatch(updateToken({ category, token: updatedToken }));
  }, [tokens, category, dispatch]);

  useEffect(() => {
    const interval = setInterval(simulateWebSocket, 2000);
    return () => clearInterval(interval);
  }, [simulateWebSocket]);
};
