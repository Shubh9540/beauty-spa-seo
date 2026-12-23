import {
  FiChevronRight,
  FiGlobe,
  FiLayers,
  FiMonitor,
} from 'react-icons/fi';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { PiFlowerLotus } from 'react-icons/pi';
import type { LocationColumn, LocationsData } from '@/types/templates.types';

interface LocationsProps {
  data: LocationsData;
}

function renderColumnIcon(icon: LocationColumn['icon']) {
  switch (icon) {
    case 'india':
      return <FaMapMarkerAlt className="h-5 w-5 shrink-0" />;
    case 'global':
      return <FiGlobe className="h-5 w-5 shrink-0" />;
    case 'services':
      return <FiMonitor className="h-5 w-5 shrink-0" />;
    case 'tools':
      return <FiLayers className="h-5 w-5 shrink-0" />;
  }
}

export function Locations({ data }: LocationsProps) {
  return (
    <section
      id="locations"
      className="w-full bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto mb-8 max-w-5xl text-center lg:mb-10">
          <div className="mb-2 flex justify-center">
            <PiFlowerLotus className="h-9 w-9 text-[#e11461]" />
          </div>
          <h2 className="font-display mb-2 text-3xl font-bold text-[#5c0b29] sm:text-[36px] lg:whitespace-nowrap lg:text-[42px]">
            {data.titleDark}{' '}
            <span className="text-[#e11461]">
              {data.titleAccent}
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-[#3d2932] sm:text-xl">
            {data.subtitle}
          </p>
        </div>

        {/* 4-Column Directory Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.columns.map((col, idx) => (
            <div
              key={`${col.title}-${idx}`}
              className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-[0_6px_24px_var(--color-shadow)]"
            >
              <div className="p-2 pb-1">
                <div className="gradient-header flex items-center gap-2 rounded-xl px-3 py-2.5 text-white">
                  {renderColumnIcon(col.icon)}
                  <h3 className="whitespace-nowrap text-[13px] font-bold tracking-tight text-white xl:text-sm">
                    {col.title}
                  </h3>
                </div>
              </div>

              <ul className="divide-y divide-[var(--color-border)]/70">
                {col.links.map((link, lIdx) => (
                  <li key={`${link.label}-${lIdx}`}>
                    <a
                      href={link.href}
                      className="flex items-center justify-between gap-2 px-4 py-2.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-primary-soft)]/50 hover:text-[var(--color-primary)]"
                    >
                      <span className="truncate">{link.label}</span>
                      <FiChevronRight className="h-4 w-4 shrink-0 text-[var(--color-primary)]/70" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
