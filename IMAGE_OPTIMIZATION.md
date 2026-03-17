# Image Optimization Strategy

## Current Situation
- You have two folders: `src/assets/` and `src/assets-optimized/`
- Assets-optimized likely has better compression and formats
- PageSpeed shows potential savings of **7,875 KiB** on image delivery

## Quick Win: Switch to Optimized Assets

### Find and Replace Pattern
Search for: `from.*\/assets\/`
Replace with: `from '@/assets-optimized/'`

This is the fastest way to implement image optimization system-wide.

## Image Format Priority (Mobile Optimization)

For best mobile performance, serve in this order:
1. **AVIF** - Best compression (50% smaller than JPEG)
2. **WebP** - Good compression (30% smaller than JPEG)  
3. **JPEG** - Fallback for old browsers

### Modern HTML Picture Element
```tsx
<picture>
  {/* Desktop AVIF */}
  <source srcSet={require('@/assets-optimized/hero/desktop.avif')} type="image/avif" media="(min-width: 768px)" />
  
  {/* Desktop WebP */}
  <source srcSet={require('@/assets-optimized/hero/desktop.webp')} type="image/webp" media="(min-width: 768px)" />
  
  {/* Mobile AVIF */}
  <source srcSet={require('@/assets-optimized/hero/mobile.avif')} type="image/avif" />
  
  {/* Mobile WebP */}
  <source srcSet={require('@/assets-optimized/hero/mobile.webp')} type="image/webp" />
  
  {/* Fallback JPEG */}
  <img 
    src={require('@/assets-optimized/hero/mobile.jpg')} 
    alt="Hero Banner"
    loading="lazy"
    decoding="async"
    width={1200}
    height={600}
  />
</picture>
```

## Responsive Images with srcset
```tsx
<img
  srcSet={`
    ${require('@/assets-optimized/service/mobile-sm.webp')} 480w,
    ${require('@/assets-optimized/service/mobile-md.webp')} 768w,
    ${require('@/assets-optimized/service/desktop-lg.webp')} 1200w
  `}
  sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
  src={require('@/assets-optimized/service/fallback.jpg')}
  alt="Service"
  loading="lazy"
  decoding="async"
  width={400}
  height={300}
/>
```

## Lazy Loading
Add to ALL below-the-fold images:
```tsx
loading="lazy"      // Native lazy loading
decoding="async"    // Async decoding
width={w}          // Prevent layout shift
height={h}         // Prevent layout shift
```

## CSS Image Optimization
```css
/* Use contain for performance */
.image-container {
  contain: layout style paint;
  aspect-ratio: 16 / 9;
}

/* Prevent layout shift */
img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: attr(width) / attr(height);
}
```

## Components to Update (Priority Order)

### CRITICAL (LCP affects - do first)
- [ ] `HeroBanner.tsx` - Hero image is largest paint
- [ ] `HeroImageCarousel.tsx` - Initial carousel image

### HIGH (Visible above fold)
- [ ] `ServicesSection.tsx` - Service card images
- [ ] `TeamSection.tsx` - Team member images  
- [ ] `TestimonialsSection.tsx` - Testimonial images
- [ ] `AboutSection.tsx` - About section images

### MEDIUM (Below fold)
- [ ] `GallerySection.tsx` - Gallery images
- [ ] `TechnologySection.tsx` - Tech images
- [ ] `InsuranceSection.tsx` - Insurance logos

### LOW (Non-critical)
- [ ] `Footer.tsx` - Footer images/logos
- [ ] Social media/testimonial profile pics

## Banner Images Checklist
- [ ] **Desktop**: 1200px width, AVIF/WebP formats
- [ ] **Tablet**: 768px width, AVIF/WebP formats
- [ ] **Mobile**: 480px width, AVIF/WebP formats (PRIORITY for LCP!)
- [ ] All have `loading="lazy"` except hero
- [ ] All have explicit `width` and `height` attributes
- [ ] Critical images preloaded in head

## Image Preloading Strategy

### In index.html head (only critical images):
```html
<!-- Hero banner only - this is LCP -->
<link rel="preload" as="image" href="/assets-optimized/hero/mobile.webp" media="(max-width: 768px)"/>
<link rel="preload" as="image" href="/assets-optimized/hero/desktop.webp" media="(min-width: 768px)"/>
```

### Everything else: lazy load
```tsx
loading="lazy"  // Everything except above-fold critical images
```

## Compression Settings

Current setup in `vite.config.ts`:
- ✅ Gzip compression (for HTML, CSS, JS)
- ✅ Brotli compression (better compression ratio)
- ⚠️ Images need separate optimization

## Testing Image Size Reduction

```bash
# After optimization, compare sizes
ls -lh src/assets/*.jpg | awk '{print $5, $9}' > before.txt
ls -lh src/assets-optimized/*.webp | awk '{print $5, $9}' > after.txt
# Should see 50-70% size reduction
```

## Tools for Further Image Optimization

If needed, these optimize even more:
```bash
# Install sharp-cli for local optimization
npm install -g sharp-cli

# Convert and resize
sharp input.jpg -o output.webp --quality 80

# Generate multiple sizes
for size in 480 768 1200; do
  sharp input.jpg -o output-$size.webp -r $size
done
```

## Impact on Performance Metrics

After implementing image optimization:
- ✅ **LCP**: Reduce by 2-3 seconds (hero image optimization)
- ✅ **CLS**: Reduce by 0.3-0.5 (fixed dimensions prevent shift)
- ✅ **FCP**: Reduce by 0.5-1 second (faster image delivery)
- ✅ **Total Load**: Save 7.8 MB of data

## Quick Implementation Steps

1. **Immediate** (5 minutes):
   - Search/replace assets → assets-optimized
   - Add `loading="lazy"` to all below-fold images
   - Add `width` and `height` attributes

2. **Short-term** (30 minutes):
   - Update HeroBanner with picture element for AVIF/WebP
   - Update HeroImageCarousel similarly
   - Test on mobile device

3. **Medium-term** (2 hours):
   - Implement srcset for responsive images
   - Update rest of image components
   - Add preloading for critical images

## Verification Checklist

After optimization:
- [ ] Run `npm run build` without errors
- [ ] No console warnings about images
- [ ] PageSpeed score improved (target: 75+)
- [ ] Images load faster on slow 3G (DevTools > Network > Slow 3G)
- [ ] No layout shift on image load (CLS < 0.1)
- [ ] Mobile load time < 3 seconds (FCP)

## Resources
- [Image Optimization Guide](https://web.dev/image-implementation/)
- [AVIF vs WebP](https://www.smashingmagazine.com/2021/09/modern-image-formats-avif-webp/)
- [Responsive Images](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images)
