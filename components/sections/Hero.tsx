'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiChevronDown,
  FiMail,
  FiPhone,
  FiShield,
  FiUser,
} from 'react-icons/fi';
import { PiFlowerLotus, PiLeaf } from 'react-icons/pi';
import type { HeroData, HeroHighlight } from '@/types/templates.types';

interface HeroProps {
  data: HeroData;
}

function renderHighlightIcon(icon: HeroHighlight['icon']) {
  switch (icon) {
    case 'therapists':
      return <PiFlowerLotus className="h-5 w-5 text-[var(--color-primary)]" />;
    case 'hygienic':
      return <FiShield className="h-5 w-5 text-[var(--color-primary)]" />;
    case 'products':
      return <PiLeaf className="h-5 w-5 text-[var(--color-primary)]" />;
  }
}

export function Hero({ data }: HeroProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [isDateInput, setIsDateInput] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !service.trim()) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setName('');
    setPhone('');
    setEmail('');
    setService('');
    setDate('');
    setIsDateInput(false);
  };

  return (
    <section
      id="hero"
      className="hero-surface relative w-full overflow-hidden py-10 lg:py-16"
    >
      {/* Full-color background image shifted left so the woman's face sits cleanly between text and form */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="relative h-full w-full lg:mx-auto lg:w-[68%] lg:-translate-x-[8%]">
          <Image
            src={data.backgroundImage}
            alt={data.backgroundImageAlt}
            fill
            priority
            unoptimized
            className="object-cover object-[75%_center] lg:object-[80%_center]"
          />
          <div className="absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-[#fff5f8] via-[#fff5f8]/80 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#fce4ee] via-[#fce4ee]/65 to-transparent" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#fff5f8] via-[#fff5f8]/85 to-transparent lg:w-[43%]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:gap-10">
          {/* Left Hero Copy */}
          <div className="w-full max-w-[560px]">
            <div className="mb-3 flex items-center gap-3">
              <p className="text-base font-bold uppercase tracking-[0.14em] text-[#e11461] sm:text-lg">
                {data.eyebrow}
              </p>
              <span className="hidden h-[2px] w-16 bg-[#e11461] sm:inline-block" />
            </div>

            <h1 className="font-display mb-4 text-4xl font-bold leading-[1.12] text-[#5c0b29] sm:text-[48px] lg:text-[54px]">
              {data.headlineTop}
              <br />
              <span>{data.headlineAccent}</span>
            </h1>

            <p className="mb-7 max-w-[520px] text-lg leading-relaxed text-[#3d2932] sm:text-xl">
              {data.subtitle}
            </p>

            {/* Inline Trust Highlights */}
            <div className="flex flex-wrap items-center gap-y-2 sm:divide-x sm:divide-[var(--color-primary)]/20">
              {data.highlights.map((item, idx) => (
                <div
                  key={`${item.icon}-${idx}`}
                  className={`inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-heading)] sm:text-[15px] ${
                    idx === 0 ? 'pr-4' : 'px-4'
                  }`}
                >
                  {renderHighlightIcon(item.icon)}
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Compact Enquiry Card */}
          <div className="w-full max-w-[340px] shrink-0">
            <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-[0_20px_50px_rgba(166,27,77,0.16)]">
              <div className="gradient-header flex items-center gap-3 px-5 pb-5 pt-4 text-white">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <FiCalendar className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold leading-tight text-white">
                    {data.form.title}
                  </h2>
                  <p className="text-[11px] text-white/85">
                    {data.form.subtitle}
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="-mt-2.5 space-y-2.5 rounded-t-2xl bg-[var(--color-card)] p-4 pt-5"
              >
                <div className="relative">
                  <FiUser className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-primary)]" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={data.form.namePlaceholder}
                    aria-label={data.form.namePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[#fffcfd] py-2 pl-9 pr-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <FiPhone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-primary)]" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={data.form.phonePlaceholder}
                    aria-label={data.form.phonePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[#fffcfd] py-2 pl-9 pr-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <FiMail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-primary)]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={data.form.emailPlaceholder}
                    aria-label={data.form.emailPlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[#fffcfd] py-2 pl-9 pr-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <PiFlowerLotus className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-primary)]" />
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    aria-label={data.form.servicePlaceholder}
                    className="w-full appearance-none rounded-lg border border-[var(--color-border)] bg-[#fffcfd] py-2 pl-9 pr-8 text-sm text-[var(--color-heading)] focus:border-[var(--color-primary)] focus:outline-none"
                  >
                    <option value="">{data.form.servicePlaceholder}</option>
                    {data.form.services.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                  <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]" />
                </div>

                <div className="relative">
                  <FiCalendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-primary)]" />
                  <input
                    type={isDateInput || date ? 'date' : 'text'}
                    value={date}
                    onFocus={() => setIsDateInput(true)}
                    onBlur={() => {
                      if (!date) setIsDateInput(false);
                    }}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder={data.form.datePlaceholder}
                    aria-label={data.form.datePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[#fffcfd] py-2 pl-9 pr-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="gradient-cta flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-bold text-white shadow-md transition-all"
                >
                  <span>{data.form.submitLabel}</span>
                  <FiArrowRight className="h-4 w-4" />
                </button>

                {status === 'success' && (
                  <p className="flex items-start gap-2 rounded-lg bg-emerald-50 p-2 text-xs font-medium text-emerald-700">
                    <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{data.form.successMessage}</span>
                  </p>
                )}

                {status === 'error' && (
                  <p className="rounded-lg bg-rose-50 p-2 text-xs font-medium text-rose-700">
                    {data.form.errorMessage}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
