'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';
import type {
  TestimonialItem,
  TestimonialsData,
} from '@/types/templates.types';

interface TestimonialsProps {
  data: TestimonialsData;
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-[#f5c6d8] bg-[var(--color-card)] p-6 shadow-[0_8px_28px_rgba(212,54,110,0.1)]">
      <div className="mb-4 flex items-center gap-4">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[var(--color-accent)] bg-white p-0.5 sm:h-24 sm:w-24">
          <div className="relative h-full w-full overflow-hidden rounded-full">
            <Image
              src={item.avatar}
              alt={item.avatarAlt}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold leading-snug text-[var(--color-primary-dark)]">
            {item.name}
          </h3>
          <p className="text-sm text-[var(--color-text-muted)]">{item.role}</p>
          <div
            className="mt-1.5 flex items-center gap-1 text-amber-400"
            aria-label={`${item.rating} out of 5 stars`}
          >
            {Array.from({ length: item.rating }).map((_, sIdx) => (
              <FiStar key={sIdx} className="h-4 w-4 fill-amber-400" />
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1">
        <span
          aria-hidden="true"
          className="mb-0.5 block font-serif text-4xl font-bold leading-none text-[var(--color-accent)]"
        >
          &ldquo;
        </span>
        <p className="text-[15px] italic leading-relaxed text-[var(--color-heading)]/85 sm:text-base">
          {item.quote}
          <span
            aria-hidden="true"
            className="ml-1 inline-block align-bottom font-serif text-2xl font-bold leading-none text-[var(--color-accent)]"
          >
            &rdquo;
          </span>
        </p>
      </div>
    </article>
  );
}

export function Testimonials({ data }: TestimonialsProps) {
  const isSlider = data.items.length > 3;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: isSlider,
    align: 'start',
    slidesToScroll: 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setScrollSnaps(emblaApi.scrollSnapList());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || !isSlider) return;
    const rafId = requestAnimationFrame(onSelect);
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      cancelAnimationFrame(rafId);
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, isSlider, onSelect]);

  return (
    <section
      id="testimonials"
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

        {!isSlider ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.items.map((item, idx) => (
              <TestimonialCard key={`${item.name}-${idx}`} item={item} />
            ))}
          </div>
        ) : (
          <div className="relative">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous testimonial"
                className="gradient-cta hidden h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-105 sm:flex"
              >
                <FiChevronLeft className="h-5 w-5" />
              </button>

              <div ref={emblaRef} className="min-w-0 flex-1 overflow-hidden py-2">
                <div className="-ml-5 flex">
                  {data.items.map((item, idx) => (
                    <div
                      key={`${item.name}-${idx}`}
                      className="min-w-0 flex-[0_0_100%] pl-5 md:flex-[0_0_50%] lg:flex-[0_0_33.3333%]"
                    >
                      <TestimonialCard item={item} />
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next testimonial"
                className="gradient-cta hidden h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-105 sm:flex"
              >
                <FiChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Mobile Arrows + Pagination Dots */}
            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous testimonial"
                className="gradient-cta flex h-9 w-9 items-center justify-center rounded-full text-white shadow sm:hidden"
              >
                <FiChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2.5">
                {scrollSnaps.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => emblaApi?.scrollTo(idx)}
                    aria-label={`Go to testimonial ${idx + 1}`}
                    className={`h-3 w-3 rounded-full transition-all ${
                      idx === selectedIndex
                        ? 'scale-110 bg-[var(--color-accent)]'
                        : 'bg-[#f4bfd3] hover:bg-[#e58aae]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next testimonial"
                className="gradient-cta flex h-9 w-9 items-center justify-center rounded-full text-white shadow sm:hidden"
              >
                <FiChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
