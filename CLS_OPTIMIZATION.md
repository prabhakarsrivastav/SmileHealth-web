# Cumulative Layout Shift (CLS) Optimization Guide

## Current Issue
- **Current CLS Score**: 1.43 ⚠️ (Target: < 0.1)
- This means the page is shifting/jumping too much during load
- Mobile users particularly hate this - feels janky and hurts UX

## Common Causes in Your Project

### 1. Images Without Fixed Dimensions
**Problem**: Images load after text, pushing content down
**Solution**: Add `width` and `height` attributes

```tsx
// ❌ BAD - No dimensions specified
<img src="image.jpg" alt="Alt text" />

// ✅ GOOD - Always specify dimensions
<img 
  src="image.jpg" 
  alt="Alt text"
  width={1200}
  height={600}
  style={{ width: '100%', height: 'auto' }}
/>
```

### 2. Missing aspect-ratio CSS
**Problem**: Empty space while image loads
**Solution**: Use aspect-ratio to pre-allocate space

```tsx
// Component style
const imageContainer = {
  aspectRatio: '16 / 9',
  backgroundColor: '#f0f0f0', // Placeholder color
  overflow: 'hidden',
};

<div style={imageContainer}>
  <img src="image.jpg" alt="Alt" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
</div>
```

### 3. Ads/Embeds Inserting Late
**Problem**: Google Ads, Facebook embeds load and shift layout
**Solution**: Pre-allocate space with containers

```tsx
// ❌ BAD
<div id="ad-container" />

// ✅ GOOD
<div style={{ 
  minHeight: '250px', // Reserve space
  marginBottom: '1rem'
}}>
  <div id="ad-container" />
</div>
```

### 4. Fonts Causing FOUT (Flash Of Unstyled Text)
**Problem**: Font loads, text size changes, layout shifts
**Solution**: Use font-display: swap (already done ✅)

### 5. Dynamic Content (Modals, Tooltips)
**Problem**: Modals appear and push content
**Solution**: Use position: fixed or absolute

```tsx
// ✅ GOOD - Fixed positioning doesn't affect layout
<Modal
  style={{
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000
  }}
>
  {/* Content */}
</Modal>
```

## Components to Audit (High CLS Risk)

### CRITICAL Issues
- [ ] **HeroBanner.tsx** - Hero image could shift if not sized
- [ ] **HeroImageCarousel.tsx** - Carousel slides shift without fixed height
- [ ] **Navigation.tsx** - Mobile menu toggle could cause shift
- [ ] **EmergencyModal.tsx** - Modal appearance

### HIGH Issues  
- [ ] **ServicesSection.tsx** - Service cards grid might reflow
- [ ] **TestimonialsSection.tsx** - Testimonial cards
- [ ] **GoogleReviewsSection.tsx** - Reviews might load late
- [ ] **TeamSection.tsx** - Team member cards

### MEDIUM Issues
- [ ] **GallerySection.tsx** - Gallery images
- [ ] **Footer.tsx** - Footer content

## CSS Fix Template

Add this to your component styles:

```css
/* Prevent layout shift on image load */
.image-container {
  position: relative;
  background-color: #f5f5f5; /* Placeholder while loading */
  overflow: hidden;
  
  /* Pre-allocate space - adjust ratio as needed */
  aspect-ratio: 16 / 9;
  
  /* Contain layout calculations */
  contain: layout style paint;
}

.image-container img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

/* For cards/containers */
.card {
  min-height: 300px; /* Prevent collapse while loading content */
}

/* For carousels - fix height */
.carousel-container {
  height: 400px; /* Mobile height */
}

@media (min-width: 768px) {
  .carousel-container {
    height: 600px; /* Desktop height */
  }
}
```

## React Component Example

```tsx
import { CSSProperties } from 'react';

interface ImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  loading?: 'lazy' | 'eager';
}

export const OptimizedImage = ({ src, alt, width, height, loading = 'lazy' }: ImageProps) => {
  const aspectRatio = width / height;
  
  const containerStyle: CSSProperties = {
    position: 'relative',
    aspectRatio: `${width} / ${height}`,
    backgroundColor: '#f5f5f5',
    overflow: 'hidden',
    contain: 'layout style paint',
  };

  const imgStyle: CSSProperties = {
    display: 'block',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  };

  return (
    <div style={containerStyle}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        style={imgStyle}
      />
    </div>
  );
};

// Usage
<OptimizedImage 
  src="/images/hero.jpg"
  alt="Hero Banner"
  width={1200}
  height={600}
/>
```

## Carousel Specific Fixes

Carousels often cause massive CLS. Fix like this:

```tsx
interface CarouselProps {
  items: Item[];
  containerHeight?: string; // Mobile/Desktop responsive
}

export const OptimizedCarousel = ({ items, containerHeight = '400px' }: CarouselProps) => {
  return (
    <div
      style={{
        width: '100%',
        height: containerHeight,
        overflow: 'hidden',
        position: 'relative',
        contain: 'layout style paint', // ← Prevents external layout shifts
      }}
    >
      <div style={{ display: 'flex', height: '100%' }}>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              flex: '0 0 100%', // Each item takes full container
              height: '100%',
              overflow: 'hidden',
            }}
          >
            <img
              src={item.imageSrc}
              alt={item.alt}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
```

## Testing CLS

### 1. Chrome DevTools
```
DevTools → Performance → Record
- Interact with page as user would
- Scroll, click buttons, wait for images
- Stop recording
- Look for "Layout Shift" entries
- They should be minimal
```

### 2. WebPageTest
```
https://www.webpagetest.org/
- Select mobile device
- Check CLS in results
- Identify which elements shift
```

### 3. PageSpeed Insights
```
https://pagespeed.web.dev
- Shows CLS score
- Pinpoints elements causing shifts
```

## Fix Implementation Order

### Phase 1: Quick Wins (1 hour)
- [ ] Add `width` and `height` to all images
- [ ] Add `aspect-ratio` CSS to image containers
- [ ] Fix carousel heights (set explicit height)
- [ ] Expected CLS improvement: 1.43 → 0.8

### Phase 2: Component Updates (2 hours)
- [ ] Update HeroBanner with aspect-ratio
- [ ] Fix HeroImageCarousel dimensions
- [ ] Update card components with min-height
- [ ] Expected CLS improvement: 0.8 → 0.4

### Phase 3: Polish (1 hour)
- [ ] Add contain CSS for performance
- [ ] Use backgrounds as placeholders
- [ ] Optimize modal/dynamic content positioning
- [ ] Expected CLS improvement: 0.4 → <0.1

## Verify Your Fixes

After implementation:
```bash
# 1. Build
npm run build

# 2. Preview
npm run preview

# 3. Test in browser
# Open DevTools → Performance tab
# Scroll through page
# Check for layout shifts

# 4. Use PageSpeed Insights
# https://pagespeed.web.dev
# Should see CLS < 0.1
```

## CSS Properties for CLS Prevention

| CSS Property | Purpose | CLS Prevention |
|---|---|---|
| `width` / `height` | Explicit dimensions | ✅ Essential |
| `aspect-ratio` | Ratio-based sizing | ✅ Crucial for images |
| `min-height` | Minimum space | ✅ For dynamic content |
| `contain` | Layout containment | ✅ Improves performance |
| `object-fit` | Image scaling | ✅ Prevents distortion |
| `position: fixed` | Fixed positioning | ✅ For modals/overlays |

## Resources

- [Web Vitals: CLS](https://web.dev/cls/)
- [CLS Debugging Tools](https://web.dev/debug-layout-shifts/)
- [CSS Containment](https://developer.mozilla.org/en-US/docs/Web/CSS/contain)
- [AspectRatio in CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio)

## Expected Results

| Metric | Before | After |
|---|---|---|
| CLS Score | 1.43 | < 0.1 |
| User Experience | Janky/Stuttering | Smooth |
| Mobile Score | 32 | 70+ |

Once CLS is fixed, users will report much better mobile experience!
