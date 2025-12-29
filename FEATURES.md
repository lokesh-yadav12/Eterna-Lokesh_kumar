# Feature Implementation Guide

## Core Features

### 1. Token Categories

**New Pairs**
- Recently created tokens
- Shows bonding progress
- Real-time price updates
- Quick buy functionality

**Final Stretch**
- Tokens near 100% bonding curve
- Progress bar visualization
- Migration countdown
- High-priority alerts

**Migrated**
- Recently migrated to Raydium
- Post-migration metrics
- Volume tracking
- Liquidity monitoring

### 2. Interactive Components

#### Tooltips
- Hover over icons for information
- Verified token badges
- Risk indicators
- Action buttons

**Implementation:**
```tsx
<Tooltip>
  <TooltipTrigger>
    <Shield className="w-3 h-3 text-blue-400" />
  </TooltipTrigger>
  <TooltipContent>Verified Token</TooltipContent>
</Tooltip>
```

#### Popovers
- Click token address for details
- Shows holder count
- Risk score display
- Additional metadata

**Implementation:**
```tsx
<Popover>
  <PopoverTrigger asChild>
    <button>{token.address}</button>
  </PopoverTrigger>
  <PopoverContent>
    {/* Token details */}
  </PopoverContent>
</Popover>
```

#### Modals
- Quick buy dialog
- Token information
- Transaction confirmation
- Error messages

**Implementation:**
```tsx
<Dialog open={!!selectedToken}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Quick Buy</DialogTitle>
    </DialogHeader>
    {/* Buy form */}
  </DialogContent>
</Dialog>
```

### 3. Sorting

Click any column header to sort:
- Price (ascending/descending)
- 24h change
- Volume
- Market cap
- Liquidity
- Bonding progress

**Visual Indicators:**
- Arrow up: Ascending sort
- Arrow down: Descending sort
- Double arrow: Sortable column

### 4. Real-time Updates

**WebSocket Simulation:**
- Updates every 2 seconds
- Random token selection
- Smooth price transitions
- Color flash on change

**Color Coding:**
- Green flash: Price increase
- Red flash: Price decrease
- Transition duration: 500ms

### 5. Loading States

**Skeleton Loaders:**
- Shimmer animation
- Maintains layout
- Progressive loading
- No layout shift

**Error Boundaries:**
- Graceful error display
- Retry functionality
- User-friendly messages

### 6. Responsive Design

**Breakpoints:**
- 320px: Small mobile
- 375px: Mobile
- 768px: Tablet
- 1024px: Desktop
- 1440px+: Large desktop

**Adaptive Layout:**
- Column hiding on small screens
- Touch-friendly buttons
- Optimized font sizes
- Horizontal scroll for tables

### 7. Performance Features

**Optimization Techniques:**
- React.memo for components
- useMemo for calculations
- useCallback for handlers
- Code splitting
- Lazy loading

**Metrics:**
- <100ms interaction time
- 60fps animations
- <3s initial load
- 0 layout shift

## Advanced Features

### Price Flash Animation

```tsx
useEffect(() => {
  if (previousPrice !== price) {
    setFlashColor(price > previousPrice ? "green" : "red");
    setTimeout(() => setFlashColor(""), 500);
  }
}, [price, previousPrice]);
```

### Sorting Logic

```tsx
const sortedTokens = useMemo(() => {
  return [...tokens].sort((a, b) => {
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
  });
}, [tokens, sortKey, sortOrder]);
```

### Data Fetching

```tsx
const { data, isLoading, error } = useQuery({
  queryKey: ["tokens", category],
  queryFn: async () => generateMockTokens(category),
  staleTime: 30000,
  refetchInterval: 60000,
});
```

## User Interactions

1. **View Token Details**: Click token address
2. **Sort Table**: Click column header
3. **Quick Buy**: Click lightning bolt icon
4. **Switch Category**: Click tab (New/Final/Migrated)
5. **View Risk**: Hover over warning icon

## Accessibility

- Keyboard navigation
- Screen reader support
- ARIA labels
- Focus indicators
- Semantic HTML

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers
