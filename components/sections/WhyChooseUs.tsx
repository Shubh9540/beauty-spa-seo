'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { FiX } from 'react-icons/fi';
import {
  PiFlowerLotus,
  PiLeaf,
  PiPlayFill,
  PiSparkle,
  PiTestTube,
} from 'react-icons/pi';
import type {
  WhyChooseUsData,
  WhyChooseUsFeature,
} from '@/types/templates.types';

interface WhyChooseUsProps {
  data: WhyChooseUsData;
}

function renderFeatureIcon(icon: WhyChooseUsFeature['icon']) {
  switch (icon) {
    case 'staff':
      return <PiFlowerLotus className="h-9 w-9" />;
    case 'relax':
      return <PiLeaf className="h-9 w-9" />;
    case 'variety':
      return <PiSparkle className="h-9 w-9" />;
    case 'herbal':
      return <PiTestTube className="h-9 w-9" />;
  }
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    if (!isVideoOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsVideoOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVideoOpen]);

  return (
    <section
      id="why-choose-us"
      className="w-full bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <div className="mb-2 flex items-center gap-3">
              <span className="text-lg font-bold text-[#e11461] sm:text-xl">
                {data.eyebrow}
              </span>
              <span className="h-[2px] w-16 bg-[#e11461]" />
            </div>

            <h2 className="font-display mb-3 text-3xl font-bold leading-[1.18] text-[#5c0b29] sm:text-[40px] lg:text-[44px]">
              {data.titleDark}
              <br />
              <span className="text-[#e11461]">
                {data.titleAccent}
              </span>
            </h2>

            <p className="mb-7 text-lg leading-relaxed text-[#3d2932] sm:text-xl">
              {data.subtitle}
            </p>

            <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
              {data.features.map((feat, idx) => (
                <div
                  key={`${feat.icon}-${idx}`}
                  className="flex items-start gap-4"
                >
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                    {renderFeatureIcon(feat.icon)}
                  </span>
                  <div>
                    <h3 className="mb-1 text-lg font-bold text-[var(--color-heading)]">
                      {feat.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Overlapping Collage with Pink Outline Frame & Interactive Video Play Button */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[580px] pb-4 pt-2">
              {/* Decorative Magenta Outline Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[8%] left-[8%] right-[16%] top-[36%] z-10 rounded-2xl border-2 border-[var(--color-accent)]"
              />

              {/* Top-Right Primary Image */}
              <div className="relative z-0 ml-auto w-[84%] overflow-hidden rounded-2xl border-4 border-white bg-white shadow-lg">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={data.primaryImage}
                    alt={data.primaryImageAlt}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Bottom-Left Overlapping Secondary Image */}
              <div className="relative z-20 -mt-20 w-[64%] overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl sm:-mt-24">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={data.secondaryImage}
                    alt={data.secondaryImageAlt}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Interactive Play Button */}
              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                aria-label={`Play ${data.videoTitle}`}
                className="gradient-cta absolute left-[24%] top-[38%] z-30 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-white shadow-xl ring-4 ring-white transition-transform hover:scale-105"
              >
                <PiPlayFill className="ml-1 h-7 w-7" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* YouTube Video Popup Modal */}
      {isVideoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={data.videoTitle}
          onClick={() => setIsVideoOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsVideoOpen(false);
            }}
            aria-label="Close video popup"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
          >
            <FiX className="h-6 w-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
          >
            <iframe
              src={data.videoUrl}
              title={data.videoTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        </div>
      )}
    </section>
  );
}
