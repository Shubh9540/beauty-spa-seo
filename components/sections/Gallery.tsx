'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { FiChevronLeft, FiChevronRight, FiX, FiZoomIn } from 'react-icons/fi';
import type { GalleryData } from '@/types/templates.types';

interface GalleryProps {
  data: GalleryData;
}

export function Gallery({ data }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const total = data.items.length;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + total) % total
    );
  }, [total]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? data.items[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="w-full bg-[var(--color-bg-main)] py-8 lg:py-14"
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

        {/* 4x2 Photo Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item, idx) => (
            <button
              key={`${item.image}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${item.caption}`}
              className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] text-left shadow-sm transition-shadow hover:shadow-lg"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                unoptimized
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex w-full items-center justify-between p-3.5 text-white">
                  <span className="text-xs font-semibold">{item.caption}</span>
                  <FiZoomIn className="h-4 w-4 shrink-0" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            aria-label="Close gallery lightbox"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <FiX className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:left-6"
          >
            <FiChevronLeft className="h-6 w-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[85vh] w-full max-w-4xl flex-col items-center"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-black/40 shadow-2xl">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            <div className="mt-3 flex w-full items-center justify-between px-1 text-sm text-white/90">
              <span className="font-medium">{activeItem.caption}</span>
              <span className="text-xs text-white/70">
                {activeIndex + 1} / {total}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:right-6"
          >
            <FiChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
