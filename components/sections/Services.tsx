import Image from 'next/image';
import { PiFlowerLotus, PiHandSoap, PiScissors, PiSparkle } from 'react-icons/pi';
import type { ServiceItem, ServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: ServicesData;
}

function renderServiceIcon(icon: ServiceItem['icon']) {
  switch (icon) {
    case 'facial':
      return <PiSparkle className="h-7 w-7" />;
    case 'massage':
      return <PiFlowerLotus className="h-7 w-7" />;
    case 'hair':
      return <PiScissors className="h-7 w-7" />;
    case 'nail':
      return <PiHandSoap className="h-7 w-7" />;
  }
}

export function Services({ data }: ServicesProps) {
  return (
    <section
      id="services"
      className="w-full bg-[var(--color-bg-soft)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto mb-8 max-w-3xl text-center lg:mb-10">
          <div className="mb-2 flex items-center justify-center gap-3.5">
            <span className="h-[2px] w-16 bg-[#e11461]" />
            <span className="text-lg font-bold text-[#e11461] sm:text-xl">
              {data.eyebrow}
            </span>
            <span className="h-[2px] w-16 bg-[#e11461]" />
          </div>
          <h2 className="font-display mb-2.5 text-3xl font-bold text-[#5c0b29] sm:text-[40px] lg:text-[44px]">
            {data.titleDark}{' '}
            <span className="text-[#e11461]">
              {data.titleAccent}
            </span>
          </h2>
          <p className="text-lg text-[#3d2932] sm:text-xl">
            {data.subtitle}
          </p>
        </div>

        {/* 2x2 Horizontal Card Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.items.map((item, idx) => (
            <article
              key={`${item.title}-${idx}`}
              className="flex flex-col items-stretch gap-4 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-3.5 shadow-[0_6px_24px_var(--color-shadow)] transition-shadow hover:shadow-[0_12px_32px_rgba(166,27,77,0.12)] sm:flex-row"
            >
              <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl sm:aspect-auto sm:min-h-[175px] sm:w-[42%]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-center py-1 pr-1">
                <div className="mb-2.5 flex items-center gap-3">
                  <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)] p-2.5 text-[var(--color-primary)]">
                    {renderServiceIcon(item.icon)}
                  </span>
                  <h3 className="text-xl font-bold text-[var(--color-heading)]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[15px] leading-relaxed text-[var(--color-text)] sm:text-base">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
