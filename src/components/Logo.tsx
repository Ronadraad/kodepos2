import React from 'react';
import { site } from '../data/site';

interface LogoProps {
  className?: string;
  /** Jika true, logo menyesuaikan diri dengan mode gelap. */
  adaptive?: boolean;
}

export function Logo({ className = 'h-12 w-[88px]', adaptive = true }: LogoProps) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <img
        data-keep
        src={site.logo}
        alt="Rona Draad — Crochet & More"
        className={`h-full w-full scale-[1.32] object-cover object-[50%_42%] ${
        adaptive ? 'dark:mix-blend-lighten dark:[filter:invert(1)_hue-rotate(180deg)]' : ''}`
        } />
      
    </span>);

}
