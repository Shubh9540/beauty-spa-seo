'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import type { FaqData } from '@/types/templates.types';

interface FaqProps {
  data: FaqData;
}

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="w-full bg-[var(--color-bg-soft)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Accordion */}
          <div className="lg:col-span-6">
            <div className="mb-2 flex items-center gap-3.5">
              <span className="h-[2px] w-14 bg-[#e11461]" />
              <span className="text-lg font-bold text-[#e11461] sm:text-xl">
                {data.eyebrow}
              </span>
              <span className="h-[2px] w-14 bg-[#e11461]" />
            </div>

            <h2 className="font-display mb-2 text-3xl font-bold text-[#5c0b29] sm:text-[40px] lg:text-[44px]">
              {data.titleDark}{' '}
              <span className="text-[#e11461]">
                {data.titleAccent}
              </span>
            </h2>
            <p className="mb-6 text-lg text-[#3d2932] sm:text-xl">
              {data.subtitle}
            </p>

            <div className="space-y-3">
              {data.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                const match = item.question.match(/^(\d+\.)\s*(.*)$/);
                const numPart = match ? match[1] : '';
                const textPart = match ? match[2] : item.question;

                return (
                  <div
                    key={item.question}
                    className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-base font-bold transition-colors sm:text-[17px] ${
                        isOpen
                          ? 'gradient-cta text-white'
                          : 'bg-[var(--color-card)] text-[var(--color-heading)] hover:bg-[var(--color-primary-soft)]/40'
                      }`}
                    >
                      <span>
                        {numPart && (
                          <span
                            className={
                              isOpen
                                ? 'mr-1.5 text-white'
                                : 'mr-1.5 text-[var(--color-primary)]'
                            }
                          >
                            {numPart}
                          </span>
                        )}
                        {textPart}
                      </span>
                      {isOpen ? (
                        <FiChevronUp className="h-5 w-5 shrink-0" />
                      ) : (
                        <FiChevronDown className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="bg-[var(--color-card)] px-5 py-4 text-[15px] leading-relaxed text-[var(--color-text)] sm:text-base">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Featured Spa Photo with Vibrant Pink Organic Shape Behind */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[560px] p-3 sm:p-5">
              {/* Vibrant Pink Clockwise Organic Backdrop Shape */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rotate-6 rounded-[72px] bg-gradient-to-br from-[#f53b81] to-[#c9205d] shadow-lg"
              />

              {/* Counter-Clockwise Organic White-Bordered Photo */}
              <div className="relative z-10 aspect-[4/3.6] w-full -rotate-3 overflow-hidden rounded-[68px] border-[5px] border-white bg-white shadow-xl">
                <Image
                  src={data.sideImage}
                  alt={data.sideImageAlt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
