import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { Reveal } from './motion/Reveal';
import type { Promo } from '../types/product';

interface PromoBannerProps {
  promo: Promo;
  wide?: boolean;
}

export function PromoBanner({ promo, wide = false }: PromoBannerProps) {
  const navy = promo.tone === 'navy';
  return (
    <Reveal>
    <div
      className={`relative grid overflow-hidden rounded-3xl ${
      navy ? 'bg-panel text-paper bg-knit-light' : 'bg-sand text-navy bg-knit'} ${
      wide ? 'md:grid-cols-[1.2fr_1fr]' : 'grid-cols-[1.15fr_1fr]'}`}>
      
      <div className={`relative z-10 flex flex-col justify-center ${wide ? 'p-7 sm:p-10' : 'p-6 sm:p-8'}`}>
        <p className={`text-xs font-semibold ${navy ? 'text-gold-light' : 'text-gold-dark'}`}>{promo.eyebrow}</p>
        <h3 className={`mt-2 font-display leading-tight ${wide ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>
          {promo.title}
        </h3>
        <p className={`mt-2 text-sm ${navy ? 'text-paper/80' : 'text-muted'} ${wide ? 'max-w-md' : 'hidden sm:block'}`}>
          {promo.text}
        </p>
        <Link
          to={promo.to}
          className={`mt-5 inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-150 ${
          navy ? 'bg-gold text-navy-dark hover:bg-gold-light' : 'bg-navy text-cream hover:bg-navy-light'}`
          }>
          
          {promo.cta}
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
      <div className={`relative ${wide ? 'h-56 md:h-auto' : 'min-h-[200px]'}`}>
        <img src={promo.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </div>
    </div>
    </Reveal>);

}