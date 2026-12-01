import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { services } from '../data/services';

export function Services() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Layanan' }]} />
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 lg:pb-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-gold-dark">Layanan kami</p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-navy sm:text-5xl">Kami merajut bersama kamu</h1>
          <p className="mt-4 text-muted">Dari satu hadiah personal hingga ratusan pcs untuk toko dan reseller — atau belajar merajut sendiri. Pilih layanan yang paling sesuai.</p>
        </div>
        <div className="mt-12 space-y-8">
          {services.map((s, i) =>
          <Link key={s.slug} to={`/layanan/${s.slug}`} className="group grid overflow-hidden rounded-3xl bg-white md:grid-cols-2">
              <div className={`overflow-hidden ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                <img src={s.image} alt="" loading="lazy" className="aspect-[4/3] h-full w-full object-cover transition-transform duration-300 ease-out-soft group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <h2 className="font-display text-3xl text-navy sm:text-4xl">{s.title}</h2>
                <p className="mt-1 text-sm font-semibold text-gold-dark">{s.tagline}</p>
                <p className="mt-4 text-muted">{s.short}</p>
                <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5">
                  {s.highlights.map((h) =>
                <div key={h.label}>
                      <dt className="text-xs text-muted">{h.label}</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-navy">{h.value}</dd>
                    </div>
                )}
                </dl>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                  Lihat detail layanan
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-out-soft group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </div>
    </>);

}