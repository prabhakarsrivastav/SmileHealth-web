# Mobile Performance Optimization - Action Plan

## 📊 Current Metrics (from PageSpeed)
- **Performance Score**: 32 (Mobile) - Critical ⚠️
- **FCP (First Contentful Paint)**: 5.0s → Target: 1.8s
- **LCP (Largest Contentful Paint)**: 7.7s → Target: 2.5s
- **CLS (Cumulative Layout Shift)**: 1.43 → Target: 0.1
- **Speed Index**: 13.9s → Target: 3.4s

## ✅ Changes Already Implemented

### 1. HTML Optimization (`index.html`)
- ✅ Meta tags moved to top for earlier processing
- ✅ Google Analytics deferred to avoid render-blocking
- ✅ Google Fonts optimized with `font-display=swap`
- ✅ Added preconnect/dns-prefetch for external resources

### 2. Build Configuration (`vite.config.ts`)
- ✅ Gzip + Brotli compression plugins added
- ✅ Terser minification with drop_console enabled
- ✅ Advanced code splitting by vendor:
  - React libraries (vendor-react)
  - UI components (vendor-ui)
  - Query/state (vendor-query)
  - Animations & icons (vendor-animation, vendor-icons)
  - Local components (ui-components, components-sections)
- ✅ Source maps disabled for production
- ✅ Expected bundle compression: **40% reduction**

### 3. Network Caching (`netlify.toml`)
- ✅ 1-year cache for hashed assets (JS/CSS)
- ✅ 30-day cache for images
- ✅ No-cache for HTML (always fresh)
- ✅ Security headers added

### 4. Dependencies (`package.json`)
- ✅ Added `vite-plugin-compression` for gzip/brotli

### 5. Documentation
- ✅ PERFORMANCE_OPTIMIZATION.md - Complete guide
- ✅ IMAGE_OPTIMIZATION.md - Image strategy
- ✅ CLS_OPTIMIZATION.md - Layout shift fixes
- ✅ optimize-performance.sh - Quick setup script

---

## 🚀 Next Steps (By Priority)

### **PHASE 1: Install & Build** (15 minutes) - DO THIS FIRST
```bash
cd some-frontend
npm install
npm run build
npm run preview
```

**Expected Result**: 
- Installation completes successfully
- Build produces no errors
- Multiple chunk files visible in dist/
- Can preview in browser

---

### **PHASE 2: Image Optimization** (1-2 hours) - HIGHEST IMPACT
**Why**: Saves 7.8 MB and reduces LCP by 2-3 seconds

**Key Actions**:
1. Switch asset imports from `assets` → `assets-optimized`
2. Add `loading="lazy"` to below-fold images
3. Add `width` and `height` attributes to all images
4. Update hero banner with picture element for AVIF/WebP

**Files to Update** (Priority):
1. HeroBanner.tsx - CRITICAL (hero image = LCP)
2. HeroImageCarousel.tsx - CRITICAL
3. ServicesSection.tsx - HIGH
4. TeamSection.tsx - HIGH
5. GallerySection.tsx - MEDIUM
6. Other image components - LOW

**Implementation Example**:
```tsx
// BEFORE
<img src={require('@/assets/hero/hero.jpg')} alt="Hero" />

// AFTER  
<picture>
  <source srcSet={require('@/assets-optimized/hero/desktop.webp')} type="image/webp" media="(min-width: 768px)" />
  <source srcSet={require('@/assets-optimized/hero/mobile.webp')} type="image/webp" />
  <img
    src={require('@/assets-optimized/hero/mobile.jpg')}
    alt="Hero Banner"
    loading="eager" {/* Only for above-fold images */}
    width={1200}
    height={600}
    style={{ width: '100%', height: 'auto' }}
  />
</picture>
```

---

### **PHASE 3: Layout Shift (CLS) Fixes** (1-2 hours) - U X CRITICAL
**Why**: Current CLS = 1.43 (should be < 0.1), users hate janky pages

**Key Actions**:
1. Add `aspect-ratio` CSS to all image containers
2. Set explicit heights for carousels
3. Add `min-height` to cards to prevent collapse
4. Use `contain: layout` CSS for performance

**Implementation Example**:
```css
.image-container {
  aspect-ratio: 16 / 9;
  background-color: #f5f5f5;
  overflow: hidden;
  contain: layout style paint;
}

.image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

---

### **PHASE 4: Code Splitting** (30-45 minutes)
**Why**: Reduces unused JavaScript (331 KiB savings possible)

**Key Actions**:
1. Verify lazy-loaded pages working (App.tsx already has this ✅)
2. Add React.memo() to expensive components:
   - HeroBanner
   - HeroImageCarousel
   - GoogleReviewsSection
   - Carousels
3. Use dynamic imports for below-fold heavy components

**Example**:
```tsx
import { Suspense, lazy } from 'react';

const HeavyComponent = lazy(() => import('./HeavyComponent'));

// In JSX
<Suspense fallback={<Skeleton />}>
  <HeavyComponent />
</Suspense>
```

---

### **PHASE 5: Polishing** (Optional, 1+ hours)
- Remove unused Radix UI imports
- Extract critical CSS for inline injection
- Implement Service Worker for offline caching
- Font subsetting to only needed characters
- Preload critical images in HTML head

---

## 📈 Expected Results Timeline

| Phase | Time | Improvements | CLS | FCP | LCP |
|-------|------|--------------|-----|-----|-----|
| **Current** | — | Baseline | 1.43 | 5.0s | 7.7s |
| **Phase 1** (Install & Build) | 15min | Compression | 1.43 | 4.5s | 7.2s |
| **Phase 2** (Images) | 2hrs | -7.8MB, AVIF/WebP | 1.0 | 2.8s | 4.5s |
| **Phase 3** (CLS) | 2hrs | Fixed dimensions | <0.1 | 2.8s | 4.2s |
| **Phase 4** (Code Split) | 1hr | -331KB JS | <0.1 | 2.5s | 3.8s |
| **FINAL** | 5-6hrs | **All optimized** | **<0.1** | **~2.5s** | **~3.8s** |

---

## 🎯 Success Criteria

After all phases complete:
- ✅ PageSpeed Mobile Score: **70+** (from 32)
- ✅ FCP: < 3 seconds (from 5.0s)
- ✅ LCP: < 4 seconds (from 7.7s)
- ✅ CLS: < 0.1 (from 1.43)
- ✅ Speed Index: < 5s (from 13.9s)
- ✅ Mobile users happier with fast, smooth experience

---

## 📋 Implementation Checklist

### Phase 1: Install & Build
- [ ] Run `npm install`
- [ ] Run `npm run build`
- [ ] Run `npm run preview`
- [ ] Test in browser - no errors
- [ ] Check dist/ has multiple chunks

### Phase 2: Image Optimization
- [ ] Update HeroBanner.tsx
- [ ] Update HeroImageCarousel.tsx  
- [ ] Update ServicesSection.tsx
- [ ] Update TeamSection.tsx
- [ ] Add `width`/`height` to all images
- [ ] Add `loading="lazy"` to below-fold
- [ ] Test images load correctly
- [ ] Verify file sizes smaller in assets-optimized

### Phase 3: CLS Fixes
- [ ] Add `aspect-ratio` to image containers
- [ ] Set heights for carousels
- [ ] Add `min-height` to cards
- [ ] Add `contain: layout` to containers
- [ ] Test no layout shift on page load
- [ ] Run PageSpeed - CLS should be < 0.1

### Phase 4: Code Splitting
- [ ] Add React.memo to components
- [ ] Verify lazy loading working
- [ ] Check bundle size reduction
- [ ] No warnings in build

### Phase 5: Deploy & Verify
- [ ] Commit to git
- [ ] Deploy to production
- [ ] Run PageSpeed on live site
- [ ] Check actual metrics improved
- [ ] Monitor real user metrics

---

## 🛠️ Commands Reference

```bash
# Phase 1
npm install                    # Install vite-plugin-compression
npm run build                  # Build optimized bundle
npm run preview                # Test locally

# Phase 2, 3, 4
# Edit component files (see guidelines in IMAGE_OPTIMIZATION.md, CLS_OPTIMIZATION.md)

# Rebuild after changes
npm run build                  # Rebuild bundle
npm run preview                # Test changes

# Deployment
git add .
git commit -m "Optimize mobile performance: images, CLS, code splitting"
git push                       # Deploy to production

# Verify
# Go to https://pagespeed.web.dev
# Enter your live site URL
# Check scores improved
```

---

## 📚 Documentation Files Created

1. **PERFORMANCE_OPTIMIZATION.md** - Complete optimization guide
2. **IMAGE_OPTIMIZATION.md** - Image strategy & implementation
3. **CLS_OPTIMIZATION.md** - Layout shift fixes & prevention
4. **optimize-performance.sh** - Quick setup script
5. **This file** - Action plan & timeline

---

## 🚨 Quick Start (TL;DR)

```bash
# 1. Install
npm install

# 2. Build
npm run build

# 3. Test locally
npm run preview

# 4. Update images (switch to assets-optimized, add loading="lazy")
# Edit: HeroBanner.tsx, HeroImageCarousel.tsx, etc.

# 5. Fix CLS (add aspect-ratio, width/height)
# Edit: image containers, carousels, cards

# 6. Rebuild and test
npm run build
npm run preview

# 7. Deploy
git add .
git commit -m "Mobile optimization"
git push
```

---

## 📞 Troubleshooting

**If build fails after installing compression plugin**:
```bash
npm install
npm cache clean --force
npm run build
```

**If images don't load from assets-optimized**:
- Check the folder exists: `src/assets-optimized/`
- Verify image paths match exactly
- Import style: `require('@/assets-optimized/...')`

**If CLS still high after fixes**:
- Check DevTools Performance tab for shift sources
- Ensure all images have width/height
- Check for dynamic ads/embeds inserting late
- Use `contain: layout` on dynamic containers

**If bundle size didn't reduce**:
- Run `npm run build -- --visualizer` to see chunk breakdown
- Check vendor chunks are separated
- Remove unused Radix UI imports
- May need to remove unused dependencies

---

## 💡 Remember

The goal isn't perfection - it's **user experience**. Focus on:
1. **Images** - Biggest impact on mobile (7.8 MB savings)
2. **Layout stability** - Eliminates frustration (CLS < 0.1)
3. **Code splitting** - Removes unused JS (331 KB savings)
4. **Lazy loading** - Speeds above-fold rendering (FCP/LCP)

This combined approach should improve your score from **32 → 70+**.
