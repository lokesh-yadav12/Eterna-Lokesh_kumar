"use client";

import { useEffect } from "react";
import { TokenCategory } from "@/types/token";
import { TokenTable } from "./TokenTable";
import { useTokenData } from "@/hooks/useTokenData";
import { useWebSocket } from "@/hooks/useWebSocket";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setTokens } from "@/store/tokenSlice";

interface PulseContainerProps {
  category: TokenCategory;
}

export function PulseContainer({ category }: PulseContainerProps) {
  const dispatch = useAppDispatch();
  const tokens = useAppSelector((state) => state.tokens.tokens[category]);
  const { data, isLoading, error } = useTokenData(category);

  useEffect(() => {
    if (data) {
      dispatch(setTokens({ category, tokens: data }));
    }
  }, [data, category, dispatch]);

  useWebSocket(category, tokens);

  return (
    <TokenTable
      tokens={tokens}
      category={category}
      loading={isLoading}
      error={error?.message}
    />
  );
}
