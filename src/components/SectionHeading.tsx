import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { SplitWords } from './motion/SplitWords';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  text?: string;
  action?: {label: string;to: string;};
  light?: boolean;
}

export function SectionHeading({ eyebrow, title, text, action, light = false }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow &&
        <p className={`mb-2 text-sm font-semibold ${light ? 'text-gold-light' : 'text-gold-dark'}`}>{eyebrow}</p>
        }
        <SplitWords text={title} className={`font-display text-3xl leading-tight sm:text-4xl ${light ? 'text-cream' : 'text-navy'}`} />
        {text && <p className={`mt-3 text-base ${light ? 'text-cream/80' : 'text-muted'}`}>{text}</p>}
      </div>
      {action &&
      <Link
        to={action.to}
        className={`group inline-flex shrink-0 items-center gap-2 text-sm font-semibold ${light ? 'text-cream' : 'text-navy'}`}>
        
          {action.label}
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-out-soft group-hover:translate-x-1" />
        </Link>
      }
    </div>);

}