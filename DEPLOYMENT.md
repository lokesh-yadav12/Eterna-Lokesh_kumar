# Deployment Guide

## Prerequisites

- Node.js 18+ installed
- Git repository
- Vercel account (free tier works)

## Quick Deploy to Vercel

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/token-trading-table)

### Option 2: Manual Deploy

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
cd token-trading-table
vercel
```

4. **Production Deploy**
```bash
vercel --prod
```

### Option 3: GitHub Integration

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects Next.js and deploys

## Environment Variables

No environment variables required for this project. All data is mocked locally.

## Build Configuration

The project uses these build settings (auto-configured):

- **Framework**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`
- **Development Command**: `npm run dev`

## Performance Optimization

The deployment includes:

- Automatic code splitting
- Image optimization
- Edge caching
- Gzip compression
- HTTP/2 support

## Custom Domain (Optional)

1. Go to your project in Vercel
2. Settings > Domains
3. Add your custom domain
4. Update DNS records as instructed

## Monitoring

Vercel provides built-in analytics:
- Real-time performance metrics
- Web Vitals tracking
- Error monitoring

Access at: `https://vercel.com/YOUR_USERNAME/token-trading-table/analytics`

## Troubleshooting

### Build Fails

Check build logs in Vercel dashboard. Common issues:
- TypeScript errors: Run `npm run type-check` locally
- Missing dependencies: Ensure `package.json` is committed

### Slow Performance

- Check Lighthouse scores
- Review bundle size: `npm run build` shows bundle analysis
- Optimize images and assets

## Rollback

Vercel keeps all deployments. To rollback:
1. Go to Deployments tab
2. Find previous working deployment
3. Click "Promote to Production"
