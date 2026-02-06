import {
  Shield, Zap, Heart, Award, Users, Clock, Phone, Mail, MapPin,
  Eye, Activity, Target, TrendingUp, Check, Star, ChevronRight,
  Play, ArrowRight, Quote, Calendar, CheckCircle, AlertCircle,
  AlertTriangle, Wrench, Ambulance
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

// Extended icon map
const iconMap: Record<string, any> = {
  shield: Shield, zap: Zap, heart: Heart, award: Award, users: Users,
  clock: Clock, phone: Phone, mail: Mail, "map-pin": MapPin, eye: Eye,
  activity: Activity, target: Target, "trending-up": TrendingUp, check: Check,
  star: Star, "chevron-right": ChevronRight, play: Play, "arrow-right": ArrowRight,
  quote: Quote, calendar: Calendar, "check-circle": CheckCircle,
  "alert-circle": AlertCircle, "alert-triangle": AlertTriangle,
  wrench: Wrench, ambulance: Ambulance
};

interface ComponentRendererProps {
  component: {
    type: string;
    data: any;
    style?: Record<string, any>;
  };
}

// Default styles for components
const defaultStyles: Record<string, any> = {
  hero: { padding: '5rem 1rem', textAlign: 'center', minHeight: '520px', backgroundSize: 'cover', backgroundPosition: 'center' },
  imageText: { padding: '4rem 1rem', objectFit: 'cover' },
  iconGrid: { padding: '4rem 1rem' },
  text: { padding: '2rem 1rem', maxWidth: '64rem', margin: '0 auto' },
  image: { padding: '2rem 1rem', objectFit: 'cover' },
  cta: { padding: '4rem 1rem', textAlign: 'center' },
  ctaWithBackground: { padding: '5rem 1rem', textAlign: 'center', minHeight: '400px', backgroundSize: 'cover', backgroundPosition: 'center' },
  stats: { padding: '4rem 1rem' },
  testimonials: { padding: '4rem 1rem' },
  faq: { padding: '4rem 1rem', maxWidth: '64rem', margin: '0 auto' },
  pricing: { padding: '4rem 1rem' },
  timeline: { padding: '4rem 1rem', maxWidth: '64rem', margin: '0 auto' },
  numberedList: { padding: '4rem 1rem' },
  featureDetail: { padding: '4rem 1rem' },
  richText: { padding: '2rem 1rem' },
  spacer: { height: '3rem' },
};

export function ComponentRenderer({ component }: ComponentRendererProps): JSX.Element | null {
  const { type, data, style: customStyle } = component;

  // Merge default styles with custom styles
  const baseStyle = defaultStyles[type] || {};
  const style = { ...baseStyle, ...customStyle };

  // Build inline styles from style prop - comprehensive style support
  const buildStyles = (styleObj?: Record<string, any>): React.CSSProperties => {
    if (!styleObj) return {};
    const styles: React.CSSProperties = {};

    // Layout
    if (styleObj.width) styles.width = styleObj.width;
    if (styleObj.height) styles.height = styleObj.height;
    if (styleObj.minHeight) styles.minHeight = styleObj.minHeight;
    if (styleObj.maxWidth) styles.maxWidth = styleObj.maxWidth;

    // Spacing
    if (styleObj.padding) styles.padding = styleObj.padding;
    if (styleObj.paddingTop) styles.paddingTop = styleObj.paddingTop;
    if (styleObj.paddingRight) styles.paddingRight = styleObj.paddingRight;
    if (styleObj.paddingBottom) styles.paddingBottom = styleObj.paddingBottom;
    if (styleObj.paddingLeft) styles.paddingLeft = styleObj.paddingLeft;
    if (styleObj.margin) styles.margin = styleObj.margin;
    if (styleObj.marginTop) styles.marginTop = styleObj.marginTop;
    if (styleObj.marginRight) styles.marginRight = styleObj.marginRight;
    if (styleObj.marginBottom) styles.marginBottom = styleObj.marginBottom;
    if (styleObj.marginLeft) styles.marginLeft = styleObj.marginLeft;
    if (styleObj.gap) styles.gap = styleObj.gap;

    // Background
    if (styleObj.background) styles.background = styleObj.background;
    if (styleObj.backgroundColor) styles.backgroundColor = styleObj.backgroundColor;
    if (styleObj.backgroundGradient) styles.background = styleObj.backgroundGradient;
    if (styleObj.backgroundImage) styles.backgroundImage = styleObj.backgroundImage;
    if (styleObj.backgroundSize) styles.backgroundSize = styleObj.backgroundSize;
    if (styleObj.backgroundPosition) styles.backgroundPosition = styleObj.backgroundPosition;
    if (styleObj.backgroundRepeat) styles.backgroundRepeat = styleObj.backgroundRepeat;

    // Typography
    if (styleObj.color) styles.color = styleObj.color;
    if (styleObj.textColor) styles.color = styleObj.textColor;
    if (styleObj.fontSize) styles.fontSize = styleObj.fontSize;
    if (styleObj.fontWeight) styles.fontWeight = styleObj.fontWeight;
    if (styleObj.fontFamily) styles.fontFamily = styleObj.fontFamily;
    if (styleObj.lineHeight) styles.lineHeight = styleObj.lineHeight;
    if (styleObj.letterSpacing) styles.letterSpacing = styleObj.letterSpacing;
    if (styleObj.textAlign) styles.textAlign = styleObj.textAlign as any;
    if (styleObj.textTransform) styles.textTransform = styleObj.textTransform as any;

    // Border
    if (styleObj.border) styles.border = styleObj.border;
    if (styleObj.borderRadius) styles.borderRadius = styleObj.borderRadius;
    if (styleObj.borderColor) styles.borderColor = styleObj.borderColor;
    if (styleObj.borderWidth) styles.borderWidth = styleObj.borderWidth;

    // Effects
    if (styleObj.boxShadow) styles.boxShadow = styleObj.boxShadow;
    if (styleObj.opacity !== undefined) styles.opacity = styleObj.opacity;
    if (styleObj.filter) styles.filter = styleObj.filter;
    if (styleObj.transform) styles.transform = styleObj.transform;
    if (styleObj.transition) styles.transition = styleObj.transition;

    // Image
    if (styleObj.objectFit) styles.objectFit = styleObj.objectFit as any;
    if (styleObj.objectPosition) styles.objectPosition = styleObj.objectPosition;

    return styles;
  };

  // Helper to get element-specific styles
  const getElementStyle = (elementKey: string): React.CSSProperties => {
    const elementStyle = style?.elementStyles?.[elementKey];
    return elementStyle ? buildStyles(elementStyle) : {};
  };

  // Helper to apply overlay if present
  const getOverlayStyle = (): React.CSSProperties => {
    if (!style?.overlay) return {};
    return {
      position: 'absolute' as const,
      inset: 0,
      backgroundColor: style.overlay.color || 'rgba(0,0,0,0.5)',
      opacity: style.overlay.opacity || 0.5,
      pointerEvents: 'none' as const,
    };
  };

  const sectionStyles = buildStyles(style);
  const backgroundClass = data?.backgroundColor || '';

  // Hero Component
  if (type === "hero") {
    const hasOverlay = style?.overlay && data.backgroundImage;
    const badgeStyle = getElementStyle('badge');
    const hasBadgeColor = badgeStyle.backgroundColor || badgeStyle.color;
    return (
      <section
        className={`${backgroundClass} relative ${data.textAlign === 'center' ? 'text-center' : ''}`}
        style={sectionStyles}
      >
        {data.backgroundImage && (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center z-0"
              style={{ backgroundImage: `url(${data.backgroundImage})`, ...getElementStyle('background-image') }}
            />
            {hasOverlay && <div style={getOverlayStyle()} className="z-0" />}
          </>
        )}
        <div className="container mx-auto relative z-10 px-4">
          {data.badge && (
            <Badge className={`mb-4 inline-block ${!hasBadgeColor ? 'bg-primary' : ''}`} style={badgeStyle}>{data.badge}</Badge>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" style={getElementStyle('title')}>
            {data.title || "Hero Title"}
          </h1>
          {data.subtitle && (
            <div className="text-lg md:text-xl mb-8 max-w-3xl mx-auto opacity-90" style={getElementStyle('subtitle')} dangerouslySetInnerHTML={{ __html: data.subtitle }} />
          )}
          <div className="flex flex-wrap gap-4 justify-center">
            {data.buttonText && (
              <Button size="lg" asChild style={getElementStyle('button')}>
                <a href={data.buttonLink || "#"}>{data.buttonText}</a>
              </Button>
            )}
            {data.secondaryButtonText && (
              (() => {
                const secStyle = getElementStyle('secondary-button');
                const enforced = { ...secStyle, borderColor: '#2B686C', color: '#2B686C' };
                return (
                  <Button
                    size="lg"
                    variant="outline"
                    asChild
                    style={enforced}
                  >
                    <a href={data.secondaryButtonLink || "#"}>{data.secondaryButtonText}</a>
                  </Button>
                );
              })()
            )}
          </div>
        </div>
      </section>
    );
  }

  // Image + Text Component
  if (type === "imageText") {
    const isImageLeft = data.imagePosition === "left";
    const contentStyle = getElementStyle('content');
    return (
      <section className={backgroundClass} style={sectionStyles}>
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-8 items-center`}>
            <div className={isImageLeft ? 'md:order-1' : 'md:order-2'}>
              <img
                src={data.imageUrl || "/placeholder.svg"}
                alt={data.heading || "Image"}
                className="w-full rounded-lg shadow-lg object-cover"
                style={getElementStyle('image')}
              />
            </div>
            <div className={isImageLeft ? 'md:order-2' : 'md:order-1'}>
              <h2 className="text-3xl font-bold mb-4" style={getElementStyle('heading')}>{data.heading || "Section Heading"}</h2>
              <div className={`mb-6 ${!contentStyle.color ? 'text-muted-foreground' : ''}`} style={contentStyle} dangerouslySetInnerHTML={{ __html: data.content || "Section content goes here." }} />
              {data.buttonText && (
                <Button asChild style={getElementStyle('button')}>
                  <a href={data.buttonLink || "#"}>{data.buttonText}</a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Icon Grid Component
  if (type === "iconGrid") {
    const columns = data.columns || 3;
    const gridClass = columns === 4 ? 'md:grid-cols-4' : columns === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3';
    return (
      <section className={backgroundClass} style={sectionStyles}>
        <div className="container mx-auto px-4">
          {data.heading && (
            <h2 className="text-3xl font-bold text-center mb-4" style={getElementStyle('heading')}>{data.heading}</h2>
          )}
          {data.description && (
            <div className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto" style={getElementStyle('description')} dangerouslySetInnerHTML={{ __html: data.description }} />
          )}
          <div className={`grid gap-6 ${gridClass}`} style={getElementStyle('grid')}>
            {(data.items || []).map((item: any, idx: number) => {
              const Icon = iconMap[item.icon] || Shield;
              const iconStyle = getElementStyle(`item-${idx}-icon`);
              const descStyle = getElementStyle(`item-${idx}-description`);
              const hasCustomIconColor = iconStyle.color || item.iconColor?.startsWith('#') || item.iconColor?.startsWith('rgb');
              return (
                <Card key={idx} className="text-center" style={getElementStyle(`item-${idx}`)}>
                  <CardContent className="pt-6">
                    <Icon
                      className={`h-12 w-12 mx-auto mb-4 ${!hasCustomIconColor ? (item.iconColor || 'text-primary') : ''}`}
                      style={hasCustomIconColor ? { color: iconStyle.color || item.iconColor, ...iconStyle } : iconStyle}
                    />
                    <h3 className="font-bold text-lg mb-2" style={getElementStyle(`item-${idx}-title`)}>{item.title}</h3>
                    <div className={`text-sm ${!descStyle.color ? 'text-muted-foreground' : ''}`} style={descStyle} dangerouslySetInnerHTML={{ __html: item.description }} />
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    );
  }


  // Numbered List Component
  if (type === "numberedList") {
    const isImageRight = data.imagePosition === "right";
    const sectionDescStyle = getElementStyle('description');
    return (
      <section className={backgroundClass} style={sectionStyles}>
        <div className="container mx-auto px-4">
          {data.heading && (
            <h2 className="text-3xl font-bold mb-4" style={getElementStyle('heading')}>{data.heading}</h2>
          )}
          {data.description && (
            <div className={`mb-6 ${!sectionDescStyle.color ? 'text-muted-foreground' : ''}`} style={sectionDescStyle} dangerouslySetInnerHTML={{ __html: data.description }} />
          )}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className={isImageRight ? 'md:order-2' : 'md:order-1'}>
              <img
                src={data.imageUrl || "/placeholder.svg"}
                alt="List illustration"
                className="w-full rounded-lg shadow-lg"
                style={getElementStyle('image')}
              />
            </div>
            <div className={isImageRight ? 'md:order-1' : 'md:order-2'}>
              <div className="space-y-4" style={getElementStyle('list')}>
                {(data.items || []).map((item: any, idx: number) => {
                  const numberStyle = getElementStyle(`item-${idx}-number`);
                  const itemDescStyle = getElementStyle(`item-${idx}-description`);
                  const hasCustomColor = numberStyle.backgroundColor || numberStyle.color || item.iconColor?.startsWith('#') || item.iconColor?.startsWith('rgb');
                  return (
                    <div key={idx} className="flex gap-4" style={getElementStyle(`item-${idx}`)}>
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${!hasCustomColor ? (item.iconColor || 'bg-primary text-primary-foreground') : ''}`}
                        style={hasCustomColor ? { backgroundColor: numberStyle.backgroundColor || item.iconColor, color: numberStyle.color || '#fff', ...numberStyle } : numberStyle}
                      >
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="font-bold mb-1" style={getElementStyle(`item-${idx}-title`)}>{item.title}</h4>
                        <div className={`text-sm ${!itemDescStyle.color ? 'text-muted-foreground' : ''}`} style={itemDescStyle} dangerouslySetInnerHTML={{ __html: item.description }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Timeline Component
  if (type === "timeline") {
    return (
      <section className={backgroundClass} style={sectionStyles}>
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-center mb-8" style={getElementStyle('heading')}>{data.heading || "Timeline"}</h2>
          <div className="space-y-6" style={getElementStyle('timeline')}>
            {(data.items || []).map((item: any, idx: number) => {
              const numberStyle = getElementStyle(`item-${idx}-number`);
              const hasCustomColor = numberStyle.backgroundColor || numberStyle.color || item.iconColor?.startsWith('#') || item.iconColor?.startsWith('rgb');
              return (
                <div key={idx} className="flex gap-4" style={getElementStyle(`item-${idx}`)}>
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${!hasCustomColor ? (item.iconColor || 'bg-primary text-primary-foreground') : ''}`}
                      style={hasCustomColor ? { backgroundColor: numberStyle.backgroundColor || item.iconColor, color: numberStyle.color || '#fff', ...numberStyle } : numberStyle}
                    >
                      {idx + 1}
                    </div>
                    {idx < (data.items.length - 1) && (
                      <div className="w-0.5 h-full bg-border mt-2" style={getElementStyle(`item-${idx}-line`)} />
                    )}
                  </div>
                  <div className="flex-1 pb-6">
                    <h3 className="font-bold text-lg mb-2" style={getElementStyle(`item-${idx}-title`)}>{item.title}</h3>
                    {(() => {
                      const itemDescStyle = getElementStyle(`item-${idx}-description`);
                      return (
                        <div className={`${!itemDescStyle.color ? 'text-muted-foreground' : ''}`} style={itemDescStyle} dangerouslySetInnerHTML={{ __html: item.description }} />
                      );
                    })()}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // Feature Detail Component
  if (type === "featureDetail") {
    const isImageLeft = data.imagePosition === "left";
    return (
      <section className={backgroundClass} style={sectionStyles}>
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className={isImageLeft ? 'md:order-1' : 'md:order-2'}>
              <img
                src={data.imageUrl || "/placeholder.svg"}
                alt={data.heading}
                className="w-full rounded-lg shadow-lg"
                style={getElementStyle('image')}
              />
            </div>
            <div className={isImageLeft ? 'md:order-2' : 'md:order-1'}>
              <h2 className="text-3xl font-bold mb-4" style={getElementStyle('heading')}>{data.heading || "Feature"}</h2>
              {(() => {
                const contentStyle = getElementStyle('content');
                return <div className={`mb-6 ${!contentStyle.color ? 'text-muted-foreground' : ''}`} style={contentStyle} dangerouslySetInnerHTML={{ __html: data.content || '' }} />;
              })()}
              <ul className="space-y-3" style={getElementStyle('features-list')}>
                {(data.features || []).map((feature: string, idx: number) => {
                  const iconStyle = getElementStyle(`feature-${idx}-icon`);
                  const hasCustomColor = iconStyle.color;
                  return (
                    <li key={idx} className="flex items-start gap-2" style={getElementStyle(`feature-${idx}`)}>
                      <Check
                        className={`h-5 w-5 mt-0.5 flex-shrink-0 ${!hasCustomColor ? 'text-primary' : ''}`}
                        style={iconStyle}
                      />
                      <span style={getElementStyle(`feature-${idx}-text`)}>{feature}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }


  // CTA Component
  if (type === "cta") {
    const descStyle = getElementStyle('description');
    return (
      <section className={backgroundClass} style={sectionStyles}>
        <div className="container mx-auto text-center max-w-3xl px-4">
          <h2 className="text-3xl font-bold mb-4" style={getElementStyle('heading')}>{data.heading || "Call to Action"}</h2>
          {data.description && (
            <div className={`mb-6 ${!descStyle.color ? 'text-muted-foreground' : ''}`} style={descStyle} dangerouslySetInnerHTML={{ __html: data.description }} />
          )}
          {data.buttonText && (
            <Button size="lg" asChild style={getElementStyle('button')}>
              <a href={data.buttonLink || "#"}>{data.buttonText}</a>
            </Button>
          )}
        </div>
      </section>
    );
  }

  // CTA with Background Component
  if (type === "ctaWithBackground") {
    const hasOverlay = style?.overlay || data.overlay;
    const headingStyle = getElementStyle('heading');
    const descStyle = getElementStyle('description');
    const hasHeadingColor = headingStyle.color;
    const hasDescColor = descStyle.color;
    return (
      <section className={`${backgroundClass} relative`} style={sectionStyles}>
        {data.backgroundImage && (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${data.backgroundImage})`, ...getElementStyle('background-image') }}
            />
            {hasOverlay && <div style={getOverlayStyle()} />}
          </>
        )}
        <div className="container mx-auto text-center max-w-3xl relative z-10 px-4">
          <h2
            className={`text-3xl font-bold mb-4 ${!hasHeadingColor && data.backgroundImage ? 'text-white' : ''}`}
            style={headingStyle}
          >
            {data.heading || "Call to Action"}
          </h2>
          {data.description && (
            <div
              className={`mb-6 ${!hasDescColor && data.backgroundImage ? 'text-white/90' : 'text-muted-foreground'}`}
              style={descStyle}
              dangerouslySetInnerHTML={{ __html: data.description }}
            />
          )}
          {data.buttonText && (
            <Button size="lg" asChild style={getElementStyle('button')}>
              <a href={data.buttonLink || "#"}>{data.buttonText}</a>
            </Button>
          )}
        </div>
      </section>
    );
  }

  // Stats Component
  if (type === "stats") {
    return (
      <section className={backgroundClass} style={sectionStyles}>
        <div className="container mx-auto px-4">
          {data.heading && (
            <h2 className="text-3xl font-bold text-center mb-8" style={getElementStyle('heading')}>{data.heading}</h2>
          )}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6" style={getElementStyle('grid')}>
            {(data.items || []).map((item: any, idx: number) => {
              const numberStyle = getElementStyle(`stat-${idx}-number`);
              const hasCustomColor = numberStyle.color || item.iconColor?.startsWith('#') || item.iconColor?.startsWith('rgb');
              return (
                <div key={idx} className="text-center" style={getElementStyle(`stat-${idx}`)}>
                  <div
                    className={`text-4xl font-bold mb-2 ${!hasCustomColor ? (item.iconColor || 'text-primary') : ''}`}
                    style={hasCustomColor ? { color: numberStyle.color || item.iconColor, ...numberStyle } : numberStyle}
                  >
                    {item.value}
                  </div>
                  <div className="text-sm text-muted-foreground" style={getElementStyle(`stat-${idx}-label`)}>{item.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // Testimonials Component
  if (type === "testimonials") {
    const isFeatured = data.layout === "featured";
    return (
      <section className={backgroundClass} style={sectionStyles}>
        <div className="container mx-auto px-4">
          {data.heading && (
            <h2 className="text-3xl font-bold text-center mb-8" style={getElementStyle('heading')}>{data.heading}</h2>
          )}
          <div className={isFeatured ? 'max-w-2xl mx-auto' : 'grid md:grid-cols-3 gap-6'} style={getElementStyle('grid')}>
            {(data.items || []).map((item: any, idx: number) => {
              const ratingStyle = getElementStyle(`testimonial-${idx}-rating`);
              const starColor = ratingStyle.color || item.starColor;
              const quoteStyle = getElementStyle(`testimonial-${idx}-quote`);
              const nameStyle = getElementStyle(`testimonial-${idx}-name`);
              const roleStyle = getElementStyle(`testimonial-${idx}-role`);
              return (
                <Card key={idx} className={isFeatured ? 'text-center' : ''} style={getElementStyle(`testimonial-${idx}`)}>
                  <CardContent className="pt-6">
                    <div className={`flex mb-3 ${isFeatured ? 'justify-center' : ''}`} style={ratingStyle}>
                      {[...Array(item.rating || 5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${!starColor ? 'fill-[#D4A68A] text-[#D4A68A]' : ''}`}
                          style={starColor ? { fill: starColor, color: starColor } : {}}
                        />
                      ))}
                    </div>
                    <p className={`mb-4 italic ${!quoteStyle.color ? 'text-muted-foreground' : ''}`} style={quoteStyle}>"{item.quote}"</p>
                    <div style={getElementStyle(`testimonial-${idx}-author`)}>
                      <div className="font-bold" style={nameStyle}>{item.name}</div>
                      <div className={`text-sm ${!roleStyle.color ? 'text-muted-foreground' : ''}`} style={roleStyle}>{item.role}</div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    );
  }


  // FAQ Component
  if (type === "faq") {
    return (
      <section className={backgroundClass} style={sectionStyles}>
        <div className="container mx-auto max-w-3xl px-4">
          {data.heading && (
            <h2 className="text-3xl font-bold text-center mb-8" style={getElementStyle('heading')}>{data.heading}</h2>
          )}
          <Accordion type="single" collapsible className="w-full" style={getElementStyle('accordion')}>
            {(data.items || []).map((item: any, idx: number) => (
              <AccordionItem key={idx} value={`item-${idx}`} style={getElementStyle(`faq-${idx}`)}>
                <AccordionTrigger className="text-left" style={getElementStyle(`faq-${idx}-question`)}>{item.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground" style={getElementStyle(`faq-${idx}-answer`)}>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    );
  }

  // Pricing Component
  if (type === "pricing") {
    return (
      <section className={backgroundClass} style={sectionStyles}>
        <div className="container mx-auto px-4">
          {data.heading && (
            <h2 className="text-3xl font-bold text-center mb-8" style={getElementStyle('heading')}>{data.heading}</h2>
          )}
          <div className="grid md:grid-cols-3 gap-6" style={getElementStyle('grid')}>
            {(data.plans || []).map((plan: any, idx: number) => (
              <Card key={idx} className={plan.highlighted ? 'border-primary shadow-lg scale-105' : ''} style={getElementStyle(`plan-${idx}`)}>
                <CardHeader style={getElementStyle(`plan-${idx}-header`)}>
                  <CardTitle style={getElementStyle(`plan-${idx}-name`)}>{plan.name}</CardTitle>
                  <div className="text-3xl font-bold" style={getElementStyle(`plan-${idx}-price`)}>
                    {plan.price}
                    <span className="text-sm text-muted-foreground" style={getElementStyle(`plan-${idx}-period`)}>{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent style={getElementStyle(`plan-${idx}-content`)}>
                  <ul className="space-y-2 mb-6" style={getElementStyle(`plan-${idx}-features`)}>
                    {(plan.features || []).map((feature: string, i: number) => {
                      const iconStyle = getElementStyle(`plan-${idx}-feature-${i}-icon`);
                      return (
                        <li key={i} className="flex items-center gap-2" style={getElementStyle(`plan-${idx}-feature-${i}`)}>
                          <Check className={`h-4 w-4 ${!iconStyle.color ? 'text-primary' : ''}`} style={iconStyle} />
                          <span className="text-sm">{feature}</span>
                        </li>
                      );
                    })}
                  </ul>
                  <Button className="w-full" variant={plan.highlighted ? 'default' : 'outline'} style={getElementStyle(`plan-${idx}-button`)}>
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Rich Text Component
  if (type === "richText") {
    return (
      <section className={backgroundClass} style={sectionStyles}>
        <div className="container mx-auto px-4">
          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: data.content || '' }} />
        </div>
      </section>
    );
  }

  // Text Component
  if (type === "text") {
    return (
      <section className={backgroundClass} style={sectionStyles}>
        <div className="container mx-auto px-4">
          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: data.content || "Text content goes here" }} />
        </div>
      </section>
    );
  }

  // Image Component
  if (type === "image") {
    return (
      <section className={backgroundClass} style={sectionStyles}>
        <div className="container mx-auto px-4">
          <img
            src={data.url || "/placeholder.svg"}
            alt={data.alt || "Image"}
            className="w-full max-w-4xl mx-auto rounded-lg shadow-lg"
          />
        </div>
      </section>
    );
  }

  // Spacer Component
  if (type === "spacer") {
    const height = style?.height || data.height || "3rem";
    return <div style={{ height }} />;
  }

  // Fallback for unknown component types
  return (
    <div className="py-6 px-4">
      <div className="container mx-auto">
        <Card>
          <CardContent className="p-6">
            <p className="text-muted-foreground">Component type "{type}" not yet implemented</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default ComponentRenderer;
