
export type Language = 'en' | 'es';

export interface Translation {
  nav: {
    howWeWork: string;
    services: string;
    results: string;
    about: string;
    pricing: string;
    faq: string;
    contact: string;
    cta: string;
  };
  hero: {
    headlineParts: string[];
    subheadline: string;
    supportingLine: string;
    primaryCTA: string;
    secondaryCTA: string;
    trustBadge: string;
  };
  problem: {
    headline: string;
    cards: Array<{
      title: string;
      text: string;
    }>;
    transition: string;
  };
  approach: {
    badges: string[];
    headline: string;
    subheadline: string;
    steps: Array<{
      title: string;
      items: string[];
    }>;
    stats: string[];
    cta: string;
  };
  methodology: {
    headline: string;
    pillars: Array<{
      title: string;
      text: string;
    }>;
  };
  comparison: {
    headlineParts: string[];
    aspects: Array<{
      label: string;
      others: string;
      we: string;
    }>;
    anchor: string;
  };
  services: {
    headlineParts: string[];
    subheadline: string;
    cards: Array<{
      title: string;
      description: string;
      benefit: string;
      cta: string;
    }>;
    note: string;
  };
  stats: {
    headlineParts: string[];
    items: Array<{
      value: string;
      label: string;
    }>;
  };
  testimonials: {
    headlineParts: string[];
    items: Array<{
      quote: string;
      name: string;
      position: string;
    }>;
  };
  idealClient: {
    headline: string;
    workWithTitle: string;
    notForTitle: string;
    workWith: string[];
    notFor: string[];
    industries: string;
    cta: string;
  };
  pricing: {
    headlineParts: string[];
    subheadline: string;
    packages: Array<{
      name: string;
      badge: string;
      setup: string;
      monthly: string;
      includes: string[];
      budget: string;
      cta: string;
      highlighted?: boolean;
    }>;
    customPlan: {
      title: string;
      description: string;
      idealForTitle: string;
      idealFor: string[];
      cta: string;
    };
    note: string;
  };
  faq: {
    headlineParts: string[];
    subheadline: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
  finalCta: {
    headlineParts: string[];
    subheadline: string;
    primary: string;
    trust: string[];
  };
  footer: {
    tagline: string;
    links: {
      quick: string;
      services: string;
      contact: string;
    };
    copyright: string;
  };
}
