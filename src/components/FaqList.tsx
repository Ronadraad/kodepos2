import React, { useState } from 'react';
import { PlusIcon } from 'lucide-react';

export function FaqList({ faqs }: {faqs: {q: string;a: string;}[];}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="divide-y divide-line border-y border-line">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <li key={f.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={`faq-${i}`}
              className="flex w-full items-center justify-between gap-4 py-5 text-left">
              
              <span className="font-semibold text-navy">{f.q}</span>
              <PlusIcon className={`h-5 w-5 shrink-0 text-gold-dark transition-transform duration-200 ease-out-soft ${isOpen ? 'rotate-45' : ''}`} />
            </button>
            <div
              id={`faq-${i}`}
              className={`grid transition-[grid-template-rows] duration-200 ease-out-soft ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              
              <p className="overflow-hidden pb-0 text-sm leading-relaxed text-muted">
                <span className="block pb-5">{f.a}</span>
              </p>
            </div>
          </li>);

      })}
    </ul>);

}