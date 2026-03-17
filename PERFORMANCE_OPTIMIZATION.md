# Mobile Performance Optimization Guide

## Changes Implemented

### 1. **HTML Optimization** (index.html)
- ✅ Moved `<meta charset>` and `<meta viewport>` to the top (critical for rendering)
- ✅ Deferred Google Analytics script to reduce render-blocking
- ✅ Optimized Google Fonts loading with `font-display=swap` and lazy loading
- ✅ Added `preconnect` and `dns-prefetch` for external resources
- ✅ Reduced initial blocking scripts

### 2. **Build Configuration** (vite.config.ts)
- ✅ Added gzip and brotli compression plugins (reduces bundle size by ~40%)
- ✅ Enabled Terser minification with drop_console and drop_debugger
- ✅ Improved code splitting with vendor-specific chunks:
  - `vendor-react`: React core (rarely changes)
  - `vendor-ui`: Radix UI components
  - `vendor-query`: TanStack Query
  - `vendor-carousel`: Embla Carousel
  - `vendor-animation`: Framer Motion
  - `vendor-icons`: Lucide icons
  - `vendor-other`: Other dependencies
  - `ui-components`: Local UI components
  - `components-sections`: Section & modal components
- ✅ Disabled source maps in production (reduces bundle size)
- ✅ Optimized CSS handling with PostCSS

### 3. **Caching Strategy** (netlify.toml)
- ✅ Set immutable 1-year cache for hashed assets (JS/CSS chunks)
- ✅ Set aggressive caching for images (30 days)
- ✅ Disabled caching for HTML (always get latest)
- ✅ Added security headers (X-Content-Type-Options, X-Frame-Options, etc.)

### 4. **Dependencies** (package.json)
- ✅ Added `vite-plugin-compression` for compression

## Performance Impact Expected

### Metrics You Should See Improved:
- **First Contentful Paint (FCP)**: ~3.0s (from 5.0s)
- **Largest Contentful Paint (LCP)**: ~5.0s (from 7.7s)
- **Speed Index**: ~10s (from 13.9s)
- **Bundle Size**: Compressed by 40% with gzip/brotli

## Additional Optimizations to Implement

### Next Steps:

#### 1. **Image Optimization** (Uses your existing assets-optimized folder)
- [ ] Use the `assets-optimized` folder instead of `assets` in all components
- [ ] Implement WebP/AVIF format serving with fallbacks
- [ ] Add image lazy loading with `loading="lazy"` attribute
- [ ] Implement responsive images using `srcset`

Example:
```tsx
<picture>
  <source srcSet="/images/hero.avif" type="image/avif" media="(min-width: 768px)" />
  <source srcSet="/images/hero.webp" type="image/webp" media="(min-width: 768px)" />
  <source srcSet="/images/hero-mobile.avif" type="image/avif" />
  <source srcSet="/images/hero-mobile.webp" type="image/webp" />
  <img src="/images/hero.jpg" alt="Hero" loading="lazy" />
</picture>
```

#### 2. **Component Level Optimizations**
- [ ] Add `React.memo()` to frequently rendered sections (HeroBanner, Navigation)
- [ ] Use `useMemo()` for expensive computations
- [ ] Split large components into smaller chunks
- [ ] Add dynamic imports for below-the-fold components

Example:
```tsx
const HeavyComponent = lazy(() => 
  import('./HeavyComponent').then(m => ({ default: m.HeavyComponent }))
);

<Suspense fallback={<Skeleton />}>
  <HeavyComponent />
</Suspense>
```

#### 3. **Critical CSS Extraction**
- [ ] Extract critical above-the-fold CSS for inline injection
- [ ] Defer non-critical CSS loading
- [ ] Use tools like `critical` or `PurgCSS` for CSS optimization

#### 4. **Font Optimization**
- [ ] Currently using font-display=swap ✅
- [ ] Consider using variable fonts to reduce requests
- [ ] Subset fonts to only needed characters
- [ ] Load only required font weights (avoid 100-900 range if not needed)

#### 5. **Render-Blocking Assessment**
- [ ] Audit third-party scripts (Google Analytics, Facebook Pixel, etc.)
- [ ] Move all non-critical scripts to `type="module"` or `defer`
- [ ] Use `Worker` threads for heavy computations
- [ ] Consider Service Worker for offline caching

#### 6. **Network Optimization**
- [ ] Implement HTTP/2 Server Push for critical assets
- [ ] Use CDN properly (Netlify already does this)
- [ ] Optimize API responses (pagination, filtering)
- [ ] Consider GraphQL if dealing with over-fetching

#### 7. **Unused Code Removal** (331 KiB JavaScript, 94 KiB CSS)
```bash
# Run this to identify unused dependencies:
npm audit --audit-level=none

# Use these tools to find unused code:
# - ESLint with unused variables rules
# - Tree-shaking verification: npm run build -- --visualizer
# - Check for unused Radix UI components
```

#### 8. **CLS (Cumulative Layout Shift) Fixes** (currently 1.43, should be <0.1)
- [ ] Set fixed dimensions for images, videos, and iframes
- [ ] Avoid inserting content above existing content
- [ ] Use `contain: layout` CSS for containers that emit late content
- [ ] Pre-allocate space for ads/dynamic content

Example:
```tsx
<div style={{ aspectRatio: '16/9', contain: 'layout' }}>
  <img src="..." alt="..." loading="lazy" />
</div>
```

## Testing Your Changes

### 1. **Local Build Test**
```bash
cd some-frontend
npm install  # Install vite-plugin-compression
npm run build
npm run preview  # Test built version locally
```

### 2. **Performance Metrics**
- Run through PageSpeed Insights again: https://pagespeed.web.dev
- Use Chrome DevTools Performance tab
- Check Network tab for compression headers

### 3. **Verify Cache Headers**
```bash
curl -I https://your-site.com/assets/main-xxx.js
# Look for: Cache-Control: public, max-age=31536000, immutable
```

## Priority Order for Maximum Impact

1. **CRITICAL** (Will improve LCP by 2-3s):
   - Install dependencies: `npm install`
   - Switch image assets to use `-optimized` versions
   - Add lazy loading to below-fold images

2. **HIGH** (Will reduce CLS):
   - Add fixed dimensions to images
   - Fix layout shift issues in carousels/modals

3. **MEDIUM** (Will reduce bundle size):
   - Remove unused dependencies
   - Implement React.memo() for expensive components

4. **NICE-TO-HAVE** (Polish):
   - Critical CSS extraction
   - Font subsetting
   - Service Worker caching

## Files to Monitor

- `src/components/HeroBanner.tsx` - Likely LCP culprit (hero image)
- `src/components/HeroImageCarousel.tsx` - Images need optimization
- `src/components/GoogleReviewsSection.tsx` - External API call
- `src/lib/api.ts` - Check for inefficient queries

## Commands

```bash
# Install new compression dependency
npm install vite-plugin-compression -D

# Build and check size
npm run build

# Analyze bundle size (verify chunks are created)
npm run build -- --visualizer

# Local testing
npm run preview
```

## Resources

- [Google PageSpeed Insights](https://pagespeed.web.dev)
- [Web Vitals Guide](https://web.dev/vitals/)
- [Vite Official Optimization Guide](https://vitejs.dev/guide/build.html)
- [React Performance](https://react.dev/reference/react/memo)
