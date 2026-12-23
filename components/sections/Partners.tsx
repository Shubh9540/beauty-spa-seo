import Image from 'next/image';
import type { PartnersData } from '@/types/templates.types';

interface PartnersProps {
  data: PartnersData;
}

export function Partners({ data }: PartnersProps) {
  return (
    <section
      id="partners"
      className="w-full bg-[var(--color-bg-soft)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto mb-8 max-w-3xl text-center lg:mb-10">
          <div className="mb-2 flex items-center justify-center gap-4">
            <span className="h-[2px] w-16 bg-[#e11461]" />
            <span className="text-lg font-bold text-[#e11461] sm:text-xl">
              {data.eyebrow}
            </span>
            <span className="h-[2px] w-16 bg-[#e11461]" />
          </div>
          <h2 className="font-display mb-2 text-3xl font-bold text-[#5c0b29] sm:text-[40px] lg:text-[44px]">
            {data.titleDark}{' '}
            <span className="text-[#e11461]">
              {data.titleAccent}
            </span>
          </h2>
          <p className="text-lg text-[#3d2932] sm:text-xl">
            {data.subtitle}
          </p>
        </div>

        {/* 6x2 Brand Logo Image Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {data.items.map((item) => (
            <div
              key={item.id}
              className="flex h-32 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-3 shadow-[0_6px_22px_var(--color-shadow)] transition-transform hover:-translate-y-0.5"
            >
              <Image
                src={item.logo}
                alt={item.alt}
                width={210}
                height={100}
                unoptimized
                className="max-h-24 w-auto max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
