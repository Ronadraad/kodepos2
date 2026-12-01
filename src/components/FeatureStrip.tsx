import React from 'react';
import { HeartHandshakeIcon, HeadphonesIcon, SparklesIcon, TruckIcon } from 'lucide-react';
import { Reveal } from './motion/Reveal';
import { features } from '../data/site';

const icons = [HeartHandshakeIcon, SparklesIcon, TruckIcon, HeadphonesIcon];

export function FeatureStrip() {
  return (
    <div className="grid grid-cols-2 gap-y-6 rounded-3xl bg-sand px-5 py-7 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-line">
      {features.map((f, i) => {
        const Icon = icons[i];
        return (
          <Reveal key={f.title} delay={i * 0.07} y={16} className="flex items-start gap-3 lg:justify-center lg:px-4">
            <Icon className="mt-0.5 h-6 w-6 shrink-0 text-navy" strokeWidth={1.6} aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-navy">{f.title}</p>
              <p className="text-xs text-muted">{f.text}</p>
            </div>
          </Reveal>);

      })}
    </div>);

}