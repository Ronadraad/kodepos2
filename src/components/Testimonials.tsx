import React from 'react';
import { QuoteIcon } from 'lucide-react';
import { StarRating } from './StarRating';
import { Reveal } from './motion/Reveal';
import { SplitWords } from './motion/SplitWords';
import { ratingSummary, testimonials } from '../data/testimonials';

export function Testimonials() {
  return (
    <section aria-labelledby="testi-heading" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.6fr]">
        <div>
          <p className="mb-2 text-sm font-semibold text-gold-dark">Kata mereka</p>
          <SplitWords id="testi-heading" text="Dirajut dengan hati, diterima dengan senyum" className="font-display text-3xl leading-tight text-navy sm:text-4xl" />
          <div className="mt-8 flex items-end gap-4">
            <span className="font-display text-6xl leading-none text-navy">{ratingSummary.average.toString().replace('.', ',')}</span>
            <div className="pb-1">
              <StarRating rating={ratingSummary.average} size="h-5 w-5" />
              <p className="mt-1 text-sm text-muted">dari {ratingSummary.total.toLocaleString('id-ID')} ulasan</p>
            </div>
          </div>
          <ul className="mt-6 space-y-2" aria-label="Sebaran rating">
            {ratingSummary.breakdown.map((r) =>
            <li key={r.stars} className="flex items-center gap-3 text-sm">
                <span className="w-10 text-muted">{r.stars} ★</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-sand">
                  <span className="block h-full rounded-full bg-gold" style={{ width: `${r.percent}%` }} />
                </span>
                <span className="w-10 text-right text-muted">{r.percent}%</span>
              </li>
            )}
          </ul>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {testimonials.map((t, i) =>
          <Reveal as="figure" key={t.id} delay={(i % 2) * 0.08} className="flex flex-col rounded-3xl bg-white p-6">
              <QuoteIcon className="h-6 w-6 text-gold" aria-hidden="true" />
              <StarRating rating={t.rating} size="h-4 w-4" />
              <blockquote className="mt-3 text-[15px] leading-relaxed text-ink">“{t.text}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 border-t border-line pt-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-sm font-semibold text-cream" aria-hidden="true">
                  {t.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-navy">{t.name}</span>
                  <span className="block text-xs text-muted">{t.city} · {t.product}</span>
                </span>
              </figcaption>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}