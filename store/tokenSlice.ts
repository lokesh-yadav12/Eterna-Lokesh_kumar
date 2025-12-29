import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Token, TokenCategory, TokenState } from "@/types/token";

const initialState: TokenState = {
  tokens: {
    new: [],
    final: [],
    migrated: [],
  },
  loading: false,
  error: null,
  sortBy: "createdAt",
  sortOrder: "desc",
};

const tokenSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<{ category: TokenCategory; tokens: Token[] }>) => {
      state.tokens[action.payload.category] = action.payload.tokens;
    },
    updateToken: (state, action: PayloadAction<{ category: TokenCategory; token: Token }>) => {
      const index = state.tokens[action.payload.category].findIndex(
        (t) => t.id === action.payload.token.id
      );
      if (index !== -1) {
        state.tokens[action.payload.category][index] = action.payload.token;
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setSorting: (state, action: PayloadAction<{ sortBy: string; sortOrder: "asc" | "desc" }>) => {
      state.sortBy = action.payload.sortBy;
      state.sortOrder = action.payload.sortOrder;
    },
  },
});

export const { setTokens, updateToken, setLoading, setError, setSorting } = tokenSlice.actions;
export default tokenSlice.reducer;
