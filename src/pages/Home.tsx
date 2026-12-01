import React from 'react';
import { Hero } from '../components/home/Hero';
import { CategoryStrip } from '../components/home/CategoryStrip';
import { BestSellers } from '../components/home/BestSellers';
import { ServicesPreview } from '../components/home/ServicesPreview';
import { AboutPreview } from '../components/home/AboutPreview';
import { PromoBanner } from '../components/PromoBanner';
import { FeatureStrip } from '../components/FeatureStrip';
import { Testimonials } from '../components/Testimonials';
import { ContactSection } from '../components/ContactSection';
import { homePromos } from '../data/promos';

export function Home() {
  return (
    <>
      <Hero />
      <CategoryStrip />
      <section aria-label="Promo" className="mx-auto mt-14 grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-2">
        {homePromos.map((p) =>
        <PromoBanner key={p.id} promo={p} />
        )}
      </section>
      <BestSellers />
      <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:pb-20">
        <FeatureStrip />
      </div>
      <ServicesPreview />
      <Testimonials />
      <AboutPreview />
      <ContactSection />
    </>);

}