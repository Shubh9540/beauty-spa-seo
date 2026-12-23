export interface HeroHighlight {
  icon: 'therapists' | 'hygienic' | 'products';
  label: string;
}

export interface HeroFormConfig {
  title: string;
  subtitle: string;
  namePlaceholder: string;
  phonePlaceholder: string;
  emailPlaceholder: string;
  servicePlaceholder: string;
  services: string[];
  datePlaceholder: string;
  submitLabel: string;
  successMessage: string;
  errorMessage: string;
}

export interface HeroData {
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  subtitle: string;
  backgroundImage: string;
  backgroundImageAlt: string;
  highlights: HeroHighlight[];
  form: HeroFormConfig;
}

export interface AboutUsHighlight {
  icon: 'therapists' | 'products' | 'solutions';
  label: string;
}

export interface AboutUsImage {
  src: string;
  alt: string;
}

export interface AboutUsData {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  description: string;
  images: AboutUsImage[];
  highlights: AboutUsHighlight[];
}

export interface ServiceItem {
  icon: 'facial' | 'massage' | 'hair' | 'nail';
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface ServicesData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  items: ServiceItem[];
}

export interface WhyChooseUsFeature {
  icon: 'staff' | 'relax' | 'variety' | 'herbal';
  title: string;
  description: string;
}

export interface WhyChooseUsData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  videoUrl: string;
  videoTitle: string;
  features: WhyChooseUsFeature[];
}

export interface PricingItem {
  icon:
    | 'swedish'
    | 'combination'
    | 'deep-tissue'
    | 'hot-stone'
    | 'relaxing'
    | 'aroma-balance'
    | 'supreme-skincare'
    | 'calming-facial'
    | 'aromatherapy-facial'
    | 'coconut-body';
  title: string;
  duration: string;
  price: string;
}

export interface PricingData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  items: PricingItem[];
}

export interface TestimonialItem {
  quote: string;
  rating: number;
  name: string;
  role: string;
  avatar: string;
  avatarAlt: string;
}

export interface TestimonialsData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  items: TestimonialItem[];
}

export interface PartnerItem {
  id: string;
  name: string;
  logo: string;
  alt: string;
}

export interface PartnersData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  items: PartnerItem[];
}

export interface GalleryItem {
  image: string;
  alt: string;
  caption: string;
}

export interface GalleryData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  items: GalleryItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  sideImage: string;
  sideImageAlt: string;
  items: FaqItem[];
}

export interface LocationLinkItem {
  label: string;
  href: string;
}

export interface LocationColumn {
  icon: 'india' | 'global' | 'services' | 'tools';
  title: string;
  links: LocationLinkItem[];
}

export interface LocationsData {
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  columns: LocationColumn[];
}

export interface PageComponentRef {
  key: string;
  component: string;
}

export interface BeautySpaSections {
  Hero: {
    variants: {
      'beauty-spaHero2': HeroData;
    };
  };
  AboutUs: {
    variants: {
      'beauty-spaAboutUs2': AboutUsData;
    };
  };
  Services: {
    variants: {
      'beauty-spaServices2': ServicesData;
    };
  };
  WhyChooseUs: {
    variants: {
      'beauty-spaWhyChooseUs2': WhyChooseUsData;
    };
  };
  Pricing: {
    variants: {
      'beauty-spaPricing2': PricingData;
    };
  };
  Testimonials: {
    variants: {
      'beauty-spaTestimonials2': TestimonialsData;
    };
  };
  Partners: {
    variants: {
      'beauty-spaPartners2': PartnersData;
    };
  };
  Gallery: {
    variants: {
      'beauty-spaGallery2': GalleryData;
    };
  };
  Faq: {
    variants: {
      'beauty-spaFaq2': FaqData;
    };
  };
  Locations: {
    variants: {
      'beauty-spaLocations2': LocationsData;
    };
  };
}

export interface BeautySpaTemplateData {
  common: {
    theme: {
      fontFamily: string;
      displayFontFamily: string;
    };
  };
  categories: {
    'beauty-spa': {
      sections: BeautySpaSections;
    };
  };
  pages: {
    home: {
      components: PageComponentRef[];
    };
  };
}
