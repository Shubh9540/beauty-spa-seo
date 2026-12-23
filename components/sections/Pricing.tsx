import { PiFlowerLotus } from 'react-icons/pi';
import type { PricingData, PricingItem } from '@/types/templates.types';

interface PricingProps {
  data: PricingData;
}

function renderPricingIcon(icon: PricingItem['icon']) {
  const common = {
    viewBox: '6 7 28 26',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-11 w-11',
    'aria-hidden': true as const,
  };

  switch (icon) {
    case 'swedish':
      return (
        <svg {...common}>
          <ellipse cx="19" cy="29" rx="10" ry="3.2" />
          <ellipse cx="19" cy="22.8" rx="8" ry="2.8" />
          <ellipse cx="19" cy="17.2" rx="5.5" ry="2.3" />
          <ellipse cx="19" cy="12.5" rx="3.2" ry="1.8" />
          <circle cx="29.5" cy="25.5" r="2.2" />
          <path d="M29.5 21.5v1.6M29.5 27.9v1.6M25.5 25.5h1.6M31.9 25.5h1.6" />
        </svg>
      );
    case 'combination':
      return (
        <svg {...common}>
          <path d="M8 22c3-2.5 7-3 11-1.5l5 1.8c1.5.5 2 2 1 3-1 1-2.5.8-4.5.2l-4-1.2" />
          <path d="M12 28c4 1 9 1.5 14-.5l5-2.2c1.2-.5 2-1.8 1.2-2.8-.8-1-2.2-.8-3.8-.2l-5 1.8" />
          <path d="M14 14c2.5-1.5 6-1.5 8.5 0" />
          <path d="M17 11.5c1.5-.8 3.5-.8 5 0" />
        </svg>
      );
    case 'deep-tissue':
      return (
        <svg {...common}>
          <path d="M20 11v18" />
          <path d="M10 15c2.2 1 3.8 2.8 4.2 5.2l-3.5 3.8" />
          <path d="M30 15c-2.2 1-3.8 2.8-4.2 5.2l3.5 3.8" />
          <path d="M13.5 12.5c1.5 1 2.5 2.5 2.8 4.5" />
          <path d="M26.5 12.5c-1.5 1-2.5 2.5-2.8 4.5" />
        </svg>
      );
    case 'hot-stone':
      return (
        <svg {...common}>
          <ellipse cx="20" cy="29" rx="11" ry="3.4" />
          <ellipse cx="20" cy="22.8" rx="8.5" ry="2.9" />
          <ellipse cx="20" cy="17.4" rx="5.5" ry="2.3" />
          <path d="M15 12.5c0-1.5 1.2-2.2 1.2-3.5M20 12.5c0-1.5 1.2-2.2 1.2-3.5M25 12.5c0-1.5 1.2-2.2 1.2-3.5" />
        </svg>
      );
    case 'relaxing':
    case 'aroma-balance':
      return (
        <svg {...common}>
          <path d="M20 11c-3.5 5.5-3.5 11 0 16.5 3.5-5.5 3.5-11 0-16.5Z" />
          <path d="M20 27.5c-6.5-1.5-10.5-6-11.5-11.5 5.2.5 9.2 4.2 11.5 11.5Z" />
          <path d="M20 27.5c6.5-1.5 10.5-6 11.5-11.5-5.2.5-9.2 4.2-11.5 11.5Z" />
          <path d="M13 28.5c2.2 1.2 11.8 1.2 14 0" />
        </svg>
      );
    case 'supreme-skincare':
      return (
        <svg {...common}>
          <rect x="10" y="15" width="8" height="15" rx="2" />
          <path d="M12 15v-3.5h4V15M11 11.5h6" />
          <rect x="21" y="21" width="10" height="9" rx="2" />
          <path d="M20.5 21h11v-2.5h-11V21Z" />
          <path d="M26 15.5c1-1.2 2.5-1.2 3 0 .5 1.2-1 2.4-3 3.5-2-1.1-3.5-2.3-3-3.5.5-1.2 2-1.2 3 0Z" />
        </svg>
      );
    case 'calming-facial':
      return (
        <svg {...common}>
          <circle cx="20" cy="21" r="7.5" />
          <path d="M12.8 19c1.8-2.2 4.4-3.2 7.2-3.2s5.4 1 7.2 3.2" />
          <path d="M16.8 21.5h1.5M21.7 21.5h1.5M18 24.8c1.2.8 2.8.8 4 0" />
          <path d="M9.5 17v3M8 18.5h3M30.5 21v3M29 22.5h3" />
        </svg>
      );
    case 'aromatherapy-facial':
      return (
        <svg {...common}>
          <path d="M15.5 20h9l2 8.5c.2 1.2-.6 2.5-2 2.5h-9c-1.4 0-2.2-1.3-2-2.5l2-8.5Z" />
          <path d="M17.5 20v-2.5h5V20" />
          <path d="M20 17.5V9M18 17.5l-4-7.5M22 17.5l4-7.5" />
          <circle cx="20" cy="25.5" r="2" />
        </svg>
      );
    case 'coconut-body':
      return (
        <svg {...common}>
          <circle cx="16.5" cy="21.5" r="6.8" />
          <ellipse cx="24.5" cy="23.5" rx="6.2" ry="5.5" />
          <ellipse cx="24.5" cy="23.5" rx="3.8" ry="3.2" />
        </svg>
      );
  }
}

export function Pricing({ data }: PricingProps) {
  const half = Math.ceil(data.items.length / 2);
  const leftItems = data.items.slice(0, half);
  const rightItems = data.items.slice(half);

  const renderRow = (item: PricingItem, idx: number, total: number) => (
    <div
      key={`${item.title}-${idx}`}
      className={`flex items-center justify-between gap-4 py-4 ${
        idx < total - 1 ? 'border-b border-[var(--color-border)]' : ''
      }`}
    >
      <div className="flex items-center gap-4">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary-dark)]">
          {renderPricingIcon(item.icon)}
        </span>
        <div>
          <h3 className="text-lg font-bold text-[var(--color-heading)] sm:text-xl">
            {item.title}
          </h3>
          <p className="text-sm text-[var(--color-text-muted)] sm:text-[15px]">
            {item.duration}
          </p>
        </div>
      </div>

      <span className="min-w-[78px] shrink-0 rounded-xl bg-[var(--color-primary-soft)] px-4 py-1.5 text-center text-lg font-extrabold text-[var(--color-primary)] sm:text-xl">
        {item.price}
      </span>
    </div>
  );

  return (
    <section
      id="pricing"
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
          <p className="mb-4 text-lg text-[#3d2932] sm:text-xl">
            {data.subtitle}
          </p>
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1.5px] w-28 bg-gradient-to-r from-transparent to-[#e11461]" />
            <PiFlowerLotus className="h-7 w-7 text-[#e11461]" />
            <span className="h-[1.5px] w-28 bg-gradient-to-l from-transparent to-[#e11461]" />
          </div>
        </div>

        {/* 2-Column Price List with Center Vertical Divider */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="md:border-r md:border-[var(--color-border)] md:pr-10">
            {leftItems.map((item, idx) =>
              renderRow(item, idx, leftItems.length)
            )}
          </div>
          <div className="border-t border-[var(--color-border)] md:border-t-0 md:pl-10">
            {rightItems.map((item, idx) =>
              renderRow(item, idx, rightItems.length)
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
