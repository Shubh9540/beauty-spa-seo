import Image from 'next/image';
import { FiCheckCircle } from 'react-icons/fi';
import { PiFlowerLotus } from 'react-icons/pi';
import type { AboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: AboutUsData;
}

export function AboutUs({ data }: AboutUsProps) {
  const [mainImg, topImg, bottomImg] = data.images;

  return (
    <section
      id="about"
      className="w-full bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <div className="mb-2 flex items-center gap-3">
              <p className="text-lg font-bold text-[#e11461] sm:text-xl">
                {data.eyebrow}
              </p>
              <span className="h-[2px] w-16 bg-[#e11461]" />
            </div>

            <div className="relative mb-4">
              <h2 className="font-display text-3xl font-bold leading-[1.18] text-[#5c0b29] sm:text-[40px] lg:text-[44px]">
                {data.titleLine1}
                <br />
                <span className="text-[#e11461]">
                  {data.titleAccent}
                </span>
              </h2>
              <PiFlowerLotus
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-0 h-16 w-16 text-[#e11461] opacity-15"
              />
            </div>

            <p className="mb-6 text-lg leading-relaxed text-[#3d2932] sm:text-xl">
              {data.description}
            </p>

            <ul className="space-y-4">
              {data.highlights.map((item, idx) => (
                <li
                  key={`${item.icon}-${idx}`}
                  className="flex items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                    <FiCheckCircle className="h-6 w-6" />
                  </span>
                  <span className="text-base font-semibold text-[var(--color-heading)] sm:text-[17px]">
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right 3-Image Collage with Soft Pink Decorative Backdrop Shapes */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[560px] p-3 sm:p-4">
              {/* Top Soft Pink Accent Shape */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[24%] right-[16%] top-0 h-28 rounded-2xl bg-[#fadbe7]"
              />
              {/* Bottom-Left & Bottom-Right Soft Pink Backdrop Shape */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 right-0 h-[44%] rounded-2xl bg-[#fadbe7]"
              />

              <div className="relative z-10 grid grid-cols-12 items-stretch gap-3.5">
                {mainImg && (
                  <div className="col-span-6 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-md">
                    <div className="relative h-full min-h-[300px] w-full sm:min-h-[360px]">
                      <Image
                        src={mainImg.src}
                        alt={mainImg.alt}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                  </div>
                )}

                <div className="col-span-6 flex flex-col gap-3.5">
                  {topImg && (
                    <div className="relative min-h-[145px] flex-1 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-md sm:min-h-[172px]">
                      <Image
                        src={topImg.src}
                        alt={topImg.alt}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                  )}
                  {bottomImg && (
                    <div className="relative min-h-[145px] flex-1 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-md sm:min-h-[172px]">
                      <Image
                        src={bottomImg.src}
                        alt={bottomImg.alt}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
