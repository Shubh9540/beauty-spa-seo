import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import type { BeautySpaTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { Services } from '@/components/sections/Services';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Pricing } from '@/components/sections/Pricing';
import { Testimonials } from '@/components/sections/Testimonials';
import { Partners } from '@/components/sections/Partners';
import { Gallery } from '@/components/sections/Gallery';
import { Faq } from '@/components/sections/Faq';
import { Locations } from '@/components/sections/Locations';

export default function Home() {
  const data = rawData as BeautySpaTemplateData;
  const sections = data.categories['beauty-spa'].sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants['beauty-spaHero2']} />,
    AboutUs: <AboutUs data={sections.AboutUs.variants['beauty-spaAboutUs2']} />,
    Services: (
      <Services data={sections.Services.variants['beauty-spaServices2']} />
    ),
    WhyChooseUs: (
      <WhyChooseUs
        data={sections.WhyChooseUs.variants['beauty-spaWhyChooseUs2']}
      />
    ),
    Pricing: <Pricing data={sections.Pricing.variants['beauty-spaPricing2']} />,
    Testimonials: (
      <Testimonials
        data={sections.Testimonials.variants['beauty-spaTestimonials2']}
      />
    ),
    Partners: (
      <Partners data={sections.Partners.variants['beauty-spaPartners2']} />
    ),
    Gallery: <Gallery data={sections.Gallery.variants['beauty-spaGallery2']} />,
    Faq: <Faq data={sections.Faq.variants['beauty-spaFaq2']} />,
    Locations: (
      <Locations data={sections.Locations.variants['beauty-spaLocations2']} />
    ),
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
