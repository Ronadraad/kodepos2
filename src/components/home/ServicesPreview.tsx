import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { Reveal } from '../motion/Reveal';
import { SectionHeading } from '../SectionHeading';
import { services } from '../../data/services';

export function ServicesPreview() {
  return (
    <section aria-labelledby="services-heading" className="bg-sand">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <SectionHeading eyebrow="Layanan kami" title="Lebih dari sekadar toko rajut" text="Pesan sesuai keinginan, belanja dalam jumlah besar, atau belajar merajut langsung bersama kami." action={{ label: 'Semua Layanan', to: '/layanan' }} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((s, i) =>
          <Reveal key={s.slug} delay={i * 0.08} className="flex">
          <Link to={`/layanan/${s.slug}`} className="group flex w-full flex-col overflow-hidden rounded-3xl bg-cream transition-transform duration-300 ease-out-soft hover:-translate-y-1">
              <div className="overflow-hidden">
                <img src={s.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out-soft group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.short}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-navy">
                  Pelajari layanan
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-out-soft group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
          )}
        </div>
      </div>
    </section>);

}