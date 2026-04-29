import type { ReactNode } from 'react';
import { IconName } from '../icon';

export interface CarouselStatistic {
  label: string;
  value: string;
}

export interface CarouselButton {
  label: string;
  variant?: 'solid' | 'outline' | 'text';
  color?:
    | 'auto'
    | 'primary'
    | 'secondary'
    | 'warning'
    | 'success'
    | 'error'
    | 'default';
  size?: 'sm' | 'md' | 'lg';
  iconName?: IconName;
  onClick?: () => void;
}

export interface ButtonLayoutConfig {
  direction?: 'horizontal' | 'vertical';
  responsive?: {
    mobile?: 'horizontal' | 'vertical';
    tablet?: 'horizontal' | 'vertical';
    desktop?: 'horizontal' | 'vertical';
  };
  gap?: number;
  wrap?: boolean;
}

export interface BannerHeroSlide {
  id: string | number;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  imageAlt?: string;
  imageHeight?: string;
  backgroundColor?: string;
  buttons?: CarouselButton[];
  buttonLayout?: ButtonLayoutConfig;
  statistics?: CarouselStatistic[];
  leftContentHtml?: string;
}

export interface CardSlide {
  id: string | number;
  title?: string;
  subtitle?: string;
  description?: string;
  image?: string;
  imageBlock?: React.ReactNode;
  imageHeightClass?: string;
  imageAlt?: string;
  rating?: number;
  buttonLabel?: string;
  onButtonClick?: () => void;
}

export interface EventSlide {
  id: string | number;
  title: string;
  eventDates?: Array<{
    label: string;
    date: string;
  }>;
  location?: {
    name: string;
    icon?: string;
  };
  image?: string;
  imageAlt?: string;
  buttons?: CarouselButton[];
}

/** Hero-style event slide: full-width image, dark overlay, centered content */
export interface EventHeroSlide {
  id: string | number;
  title: string;
  date: string;
  location: string;
  image: string;
  imageAlt?: string;
  buttonProps?: {
    buttonLabel?: string;
    onButtonClick?: () => void;
    variant?: 'solid' | 'outline' | 'text';
    color?:
      | 'auto'
      | 'primary'
      | 'secondary'
      | 'warning'
      | 'success'
      | 'error'
      | 'default';
    disabled?: boolean;
  };
  buttonUrl?: string;
  buttonNewTab?: boolean;
}

export interface ContentSlide {
  id: string | number;
  category?: string;
  title: string;
  description?: string;
  date?: string;
  image?: string;
  imageAlt?: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
}

export interface TestimonialSlide {
  id: string | number;
  title: string;
  author?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  rightContentHtml?: string;
  backgroundColor?: string;
}

export interface ImageGallerySlide {
  id: string | number;
  image: string;
  imageAlt?: string;
  caption?: string;
}

export interface CaptionedCardSlide {
  id: string | number;
  title: string;
  image: string;
  imageAlt?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
}

export interface ProductGridSlide {
  id: string | number;
  title: string;
  coverImage: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  rating?: {
    score: number;
    count?: number;
  };
  description?: string;
  learnMoreUrl?: string;
  metadata?: Record<string, unknown>;
}

export interface SplitShowcaseSlide {
  id: string | number;
  title: string;
  batches: Array<{
    id: string;
    label: string;
    dateRange: string;
  }>;
  venue: {
    name: string;
    region?: string;
    mapUrl?: string;
  };
  images: Array<{
    src: string;
    alt: string;
    priority?: boolean;
  }>;
  cta: {
    primary: {
      label: string;
      url: string;
    };
    secondary?: {
      label: string;
      url: string;
    };
  };
  buttonLayout?: ButtonLayoutConfig;
}

export interface OverlayInfoSlide {
  id: string | number;
  hero: {
    backgroundImage?: string;
    backdropColor?: string;
    title: string;
    description: string;
    stats?: Array<{
      value: string;
      label: string;
    }>;
  };
  card: {
    category?: string;
    title: string;
    description?: string;
    date?: string;
    ctaLabel?: string;
    ctaUrl?: string;
  };
}

export interface SplitHeroSlideAction {
  label: string;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  fullWidth?: boolean;
}

export interface SplitHeroSlide {
  id: string | number;
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  supportingText?: ReactNode;
  image: {
    src: string;
    alt?: string;
    position?: string;
  };
  primaryAction?: SplitHeroSlideAction;
  secondaryAction?: SplitHeroSlideAction & {
    showIcon?: boolean;
  };
  buttonLayout?: ButtonLayoutConfig;
  leftContentHtml?: string;
}

export interface ImpactCardSlide {
  id: string | number;
  title?: string;
  description?: string;
  image?: string;
  imageHeightClass?: string;
  wrapperHeightClass?: string;
  imageBlock?: React.ReactNode;
  imageAlt?: string;
  content?: React.ReactNode;
  icon?: string;
  iconAlt?: string;
}

export interface CommunityTestimonialSlide {
  id: string | number;
  quote: string;
  authorName: string;
  authorImage?: string;
  authorImageAlt?: string;
  quoteIcon?: string;
}

export interface PlayerTestimonialSlide {
  id: string | number;
  testimonial: string;
  playerName: string;
  playerRole: string;
  playerImage: string;
  playerImageAlt?: string;
}

/** Generic card slide: each slide is a ReactNode. Use for flexible card designs (EventCard, custom cards, etc.). */
export interface GenericCardSlide {
  id: string | number;
  content: ReactNode;
}

export type CarouselSlide =
  | BannerHeroSlide
  | CardSlide
  | EventSlide
  | EventHeroSlide
  | ContentSlide
  | TestimonialSlide
  | ImageGallerySlide
  | ProductGridSlide
  | SplitShowcaseSlide
  | OverlayInfoSlide
  | CaptionedCardSlide
  | SplitHeroSlide
  | ImpactCardSlide
  | CommunityTestimonialSlide
  | PlayerTestimonialSlide
  | GenericCardSlide;
