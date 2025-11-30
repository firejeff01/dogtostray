export interface ContentItem {
  id: string;
  title: string;
  description: string;
  category?: string;
  price?: string;
  tags?: string[];
  image?: string;
  meta?: string;
  author?: string;
  date?: string;
}

export interface HeroBanner {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaTo: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
