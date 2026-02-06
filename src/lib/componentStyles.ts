// Advanced component styling system

export interface ResponsiveStyle {
  sm?: ComponentStyle;
  md?: ComponentStyle;
  lg?: ComponentStyle;
}

export interface ComponentStyle {
  // Layout
  width?: string;
  height?: string;
  maxWidth?: string;
  minHeight?: string;
  
  // Spacing
  padding?: string;
  paddingTop?: string;
  paddingBottom?: string;
  paddingLeft?: string;
  paddingRight?: string;
  margin?: string;
  marginTop?: string;
  marginBottom?: string;
  marginLeft?: string;
  marginRight?: string;
  gap?: string;
  
  // Typography
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  fontSize?: string;
  fontWeight?: string | number;
  lineHeight?: string;
  letterSpacing?: string;
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  
  // Colors & Background
  color?: string;
  background?: string;
  backgroundColor?: string;
  backgroundImage?: string;
  backgroundSize?: 'cover' | 'contain' | 'auto';
  backgroundPosition?: string;
  backgroundRepeat?: 'repeat' | 'no-repeat' | 'repeat-x' | 'repeat-y';
  
  // Borders
  border?: string;
  borderRadius?: string;
  borderTop?: string;
  borderBottom?: string;
  borderLeft?: string;
  borderRight?: string;
  
  // Effects
  boxShadow?: string;
  opacity?: number;
  filter?: string;
  backdropFilter?: string;
  
  // Image specific
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  objectPosition?: string;
  
  // Position
  position?: 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  zIndex?: number;
  
  // Flexbox & Grid
  display?: 'flex' | 'grid' | 'block' | 'inline-block' | 'none';
  flexDirection?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  alignItems?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
  gridTemplateColumns?: string;
  gridTemplateRows?: string;
  
  // Overlay
  overlay?: {
    color?: string;
    opacity?: number;
    blendMode?: string;
  };
  
  // Animation
  transition?: string;
  animation?: string;
  transform?: string;
  
  // Cursor
  cursor?: 'auto' | 'pointer' | 'text' | 'move' | 'not-allowed';
  
  // Element-specific styles
  elementStyles?: Record<string, ComponentStyle>;
  
  // Responsive
  responsive?: ResponsiveStyle;
}

export const defaultStyles: Record<string, ComponentStyle> = {
  hero: {
    padding: '5rem 1rem',
    textAlign: 'center',
    minHeight: '520px',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    overlay: { color: 'rgba(0,0,0,0.35)', opacity: 0.35 },
    responsive: {
      sm: { padding: '3rem 1rem', minHeight: '360px' },
      md: { padding: '5rem 1rem', minHeight: '480px' },
      lg: { padding: '6rem 2rem', minHeight: '520px' }
    }
  },
  imageText: {
    padding: '4rem 1rem',
    responsive: { sm: { padding: '2rem 1rem' }, md: { padding: '3rem 1rem' } },
    objectFit: 'cover'
  },
  iconGrid: {
    padding: '4rem 1rem',
    responsive: { sm: { padding: '2rem 1rem' }, md: { padding: '3rem 1rem' } }
  },
  text: {
    padding: '2rem 1rem',
    maxWidth: '64rem',
    margin: '0 auto',
    responsive: { sm: { padding: '1rem' }, md: { padding: '2rem 1rem' } }
  },
  image: {
    padding: '2rem 1rem',
    objectFit: 'cover'
  },
  cta: {
    padding: '4rem 1rem',
    textAlign: 'center',
    responsive: { sm: { padding: '2rem 1rem' }, md: { padding: '3rem 1rem' } }
  },
  stats: {
    padding: '4rem 1rem',
    responsive: { sm: { padding: '2rem 1rem' } }
  },
  testimonials: {
    padding: '4rem 1rem',
    responsive: { sm: { padding: '2rem 1rem' } }
  },
  faq: {
    padding: '4rem 1rem',
    maxWidth: '64rem',
    margin: '0 auto',
    responsive: { sm: { padding: '2rem 1rem' } }
  },
  pricing: {
    padding: '4rem 1rem',
    responsive: { sm: { padding: '2rem 1rem' } }
  },
  timeline: {
    padding: '4rem 1rem',
    maxWidth: '64rem',
    margin: '0 auto',
    responsive: { sm: { padding: '2rem 1rem' } }
  },
  numberedList: {
    padding: '4rem 1rem',
    responsive: { sm: { padding: '2rem 1rem' } }
  },
  featureDetail: {
    padding: '4rem 1rem',
    responsive: { sm: { padding: '2rem 1rem' } }
  },
};

// Convert style object to inline CSS
export function styleToCSS(style: ComponentStyle): React.CSSProperties {
  const css: React.CSSProperties = {};
  
  // Layout
  if (style.width) css.width = style.width;
  if (style.height) css.height = style.height;
  if (style.maxWidth) css.maxWidth = style.maxWidth;
  if (style.minHeight) css.minHeight = style.minHeight;
  
  // Spacing
  if (style.padding) css.padding = style.padding;
  if (style.paddingTop) css.paddingTop = style.paddingTop;
  if (style.paddingBottom) css.paddingBottom = style.paddingBottom;
  if (style.paddingLeft) css.paddingLeft = style.paddingLeft;
  if (style.paddingRight) css.paddingRight = style.paddingRight;
  if (style.margin) css.margin = style.margin;
  if (style.marginTop) css.marginTop = style.marginTop;
  if (style.marginBottom) css.marginBottom = style.marginBottom;
  if (style.marginLeft) css.marginLeft = style.marginLeft;
  if (style.marginRight) css.marginRight = style.marginRight;
  if (style.gap) css.gap = style.gap;
  
  // Typography
  if (style.textAlign) css.textAlign = style.textAlign;
  if (style.fontSize) css.fontSize = style.fontSize;
  if (style.fontWeight !== undefined) css.fontWeight = style.fontWeight;
  if (style.lineHeight) css.lineHeight = style.lineHeight;
  if (style.letterSpacing) css.letterSpacing = style.letterSpacing;
  if (style.textTransform) css.textTransform = style.textTransform;
  
  // Colors & Background
  if (style.color) css.color = style.color;
  if (style.background) css.background = style.background;
  if (style.backgroundColor) css.backgroundColor = style.backgroundColor;
  if (style.backgroundImage) css.backgroundImage = style.backgroundImage;
  if (style.backgroundSize) css.backgroundSize = style.backgroundSize;
  if (style.backgroundPosition) css.backgroundPosition = style.backgroundPosition;
  if (style.backgroundRepeat) css.backgroundRepeat = style.backgroundRepeat;
  
  // Borders
  if (style.border) css.border = style.border;
  if (style.borderRadius) css.borderRadius = style.borderRadius;
  if (style.borderTop) css.borderTop = style.borderTop;
  if (style.borderBottom) css.borderBottom = style.borderBottom;
  if (style.borderLeft) css.borderLeft = style.borderLeft;
  if (style.borderRight) css.borderRight = style.borderRight;
  
  // Effects
  if (style.boxShadow) css.boxShadow = style.boxShadow;
  if (style.opacity !== undefined) css.opacity = style.opacity;
  if (style.filter) css.filter = style.filter;
  if (style.backdropFilter) css.backdropFilter = style.backdropFilter;
  
  // Image
  if (style.objectFit) css.objectFit = style.objectFit;
  if (style.objectPosition) css.objectPosition = style.objectPosition;
  
  // Position
  if (style.position) css.position = style.position;
  if (style.top) css.top = style.top;
  if (style.bottom) css.bottom = style.bottom;
  if (style.left) css.left = style.left;
  if (style.right) css.right = style.right;
  if (style.zIndex !== undefined) css.zIndex = style.zIndex;
  
  // Flexbox & Grid
  if (style.display) css.display = style.display;
  if (style.flexDirection) css.flexDirection = style.flexDirection;
  if (style.justifyContent) css.justifyContent = style.justifyContent;
  if (style.alignItems) css.alignItems = style.alignItems;
  if (style.gridTemplateColumns) css.gridTemplateColumns = style.gridTemplateColumns;
  if (style.gridTemplateRows) css.gridTemplateRows = style.gridTemplateRows;
  
  // Cursor
  if (style.cursor) css.cursor = style.cursor;
  
  // Animation
  if (style.transition) css.transition = style.transition;
  if (style.animation) css.animation = style.animation;
  if (style.transform) css.transform = style.transform;
  
  return css;
}

// Merge responsive styles with base styles
export function getResponsiveStyle(
  baseStyle: ComponentStyle,
  breakpoint: 'sm' | 'md' | 'lg'
): ComponentStyle {
  if (!baseStyle.responsive || !baseStyle.responsive[breakpoint]) {
    return baseStyle;
  }
  
  return {
    ...baseStyle,
    ...baseStyle.responsive[breakpoint],
  };
}

// Generate CSS classes for responsive design
export function getResponsiveClasses(style: ComponentStyle): string {
  const classes: string[] = [];
  
  if (style.responsive?.sm) {
    // Add sm: prefixed classes
  }
  if (style.responsive?.md) {
    // Add md: prefixed classes
  }
  if (style.responsive?.lg) {
    // Add lg: prefixed classes
  }
  
  return classes.join(' ');
}
