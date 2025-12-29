# Architecture Documentation

## Overview

This project follows atomic design principles with a focus on reusability, performance, and maintainability.

## Design Patterns

### 1. Atomic Design

**Atoms** (Basic building blocks)
- `Badge`: Status indicators
- `PercentageChange`: Price change display with color coding
- `ProgressBar`: Visual progress indicator
- `PriceCell`: Animated price display with flash effects

**Molecules** (Composite components)
- `TokenRow`: Complete table row with all token data
- `TableHeader`: Sortable column headers
- `TableSkeleton`: Loading state placeholder

**Organisms** (Complex components)
- `TokenTable`: Full table with sorting and interactions
- `PulseContainer`: Data fetching and WebSocket integration

### 2. State Management

**Redux Toolkit** for global state:
- Token data across categories
- Sorting preferences
- Loading and error states

**React Query** for server state:
- Data fetching with caching
- Automatic refetching
- Optimistic updates

### 3. Performance Optimizations

**Memoization**
```typescript
// Components wrapped with React.memo
export const TokenRow = memo(({ token, onQuickBuy }) => {
  // Only re-renders when token or onQuickBuy changes
});
```

**Callback Stability**
```typescript
const handleSort = useCallback((key: string) => {
  // Stable reference prevents child re-renders
}, [sortKey, sortOrder]);
```

**Computed Values**
```typescript
const sortedTokens = useMemo(() => {
  // Expensive sorting only runs when dependencies change
}, [tokens, sortKey, sortOrder]);
```

## Data Flow

```
User Action
    ↓
Component Event Handler
    ↓
Redux Action Dispatch
    ↓
Redux Reducer Updates State
    ↓
React Query Refetch (if needed)
    ↓
Component Re-render (memoized)
    ↓
DOM Update (minimal)
```

## WebSocket Simulation

Real-time updates are simulated using intervals:

```typescript
useEffect(() => {
  const interval = setInterval(() => {
    // Update random token price
    const updatedToken = updateTokenPrice(randomToken);
    dispatch(updateToken({ category, token: updatedToken }));
  }, 2000);
  
  return () => clearInterval(interval);
}, [tokens]);
```

## Component Communication

1. **Props**: Parent to child data flow
2. **Callbacks**: Child to parent event handling
3. **Redux**: Global state sharing
4. **Context**: Provider-based data (React Query, Tooltips)

## File Organization

```
components/
├── atoms/          # Reusable UI primitives
├── molecules/      # Composite components
├── organisms/      # Feature components
└── ui/            # Third-party wrappers (Radix UI)

hooks/             # Custom React hooks
├── useWebSocket   # Real-time data simulation
└── useTokenData   # Data fetching logic

store/             # Redux configuration
├── store.ts       # Store setup
├── tokenSlice.ts  # Token state management
└── hooks.ts       # Typed Redux hooks

lib/               # Utilities
├── utils.ts       # Helper functions
└── mock-data.ts   # Data generation

types/             # TypeScript definitions
└── token.ts       # Token interfaces
```

## Type Safety

All components use strict TypeScript:

```typescript
interface TokenRowProps {
  token: Token;
  onQuickBuy: (token: Token) => void;
}

export const TokenRow = memo(({ token, onQuickBuy }: TokenRowProps) => {
  // Fully typed component
});
```

## Accessibility

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Screen reader friendly
- Focus management in modals

## Testing Strategy

**Unit Tests**: Individual component logic
**Integration Tests**: Component interactions
**E2E Tests**: Full user workflows
**Visual Regression**: Pixel-perfect verification

## Performance Metrics

Target metrics:
- First Contentful Paint: <1.5s
- Time to Interactive: <3s
- Cumulative Layout Shift: 0
- Component render: <100ms
- Lighthouse Score: 90+

## Scalability

The architecture supports:
- Adding new token categories
- Extending table columns
- Additional data sources
- Real WebSocket integration
- Advanced filtering/search
