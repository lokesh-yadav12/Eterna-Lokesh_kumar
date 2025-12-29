# Quick Start Guide

## Installation & Setup

```bash
# Navigate to project
cd token-trading-table

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Commands

```bash
# Development
npm run dev          # Start dev server with hot reload

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Check TypeScript types
```

## First Steps

1. **Explore the Interface**
   - Three tabs: New Pairs, Final Stretch, Migrated
   - Each shows 20 tokens with real-time updates

2. **Try Interactions**
   - Click column headers to sort
   - Hover over icons for tooltips
   - Click token addresses for details
   - Click lightning bolt for quick buy

3. **Watch Real-time Updates**
   - Prices update every 2 seconds
   - Green flash = price increase
   - Red flash = price decrease

## Key Features to Test

✅ **Sorting**: Click any column header  
✅ **Tooltips**: Hover over shield/warning icons  
✅ **Popovers**: Click token address  
✅ **Modal**: Click lightning bolt (Quick Buy)  
✅ **Responsive**: Resize browser window  
✅ **Loading**: Refresh page to see skeleton loaders  

## Development Tips

### Adding New Token Data
Edit `lib/mock-data.ts`:
```typescript
export const generateMockTokens = (category: TokenCategory, count: number = 20)
```

### Customizing Styles
Edit `app/globals.css` or use Tailwind classes in components.

### Adding New Columns
1. Update `types/token.ts` interface
2. Add column in `TokenTable.tsx`
3. Add cell in `TokenRow.tsx`

### Modifying Update Frequency
Edit `hooks/useWebSocket.ts`:
```typescript
const interval = setInterval(simulateWebSocket, 2000); // Change 2000ms
```

## Troubleshooting

**Port 3000 already in use?**
```bash
# Use different port
PORT=3001 npm run dev
```

**Build errors?**
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

**TypeScript errors?**
```bash
# Check types
npm run type-check
```

## Next Steps

1. **Deploy to Vercel**: See `DEPLOYMENT.md`
2. **Understand Architecture**: See `ARCHITECTURE.md`
3. **Explore Features**: See `FEATURES.md`
4. **Create Video Demo**: Record functionality for YouTube

## Support

For issues or questions:
- Check documentation files
- Review component code
- Test in different browsers
- Verify Node.js version (18+)
