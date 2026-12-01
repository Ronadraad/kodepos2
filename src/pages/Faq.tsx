import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDownIcon, MessageCircleIcon } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { WhatsAppIcon } from '../components/SocialIcons';
import { faqItems } from '../data/faq';
import { buildWhatsAppLink } from '../utils/whatsapp';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <Breadcrumbs items={[{ label: 'FAQ' }]} />

      <section className="mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8 lg:pb-24">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-[2rem] bg-panel bg-knit-light px-6 py-12 text-paper sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-gold-light/10 blur-3xl" aria-hidden="true" />
          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy-dark/40 px-3.5 py-1.5 text-xs font-semibold text-gold-light">
              <MessageCircleIcon className="h-4 w-4" aria-hidden="true" />
              Pertanyaan yang sering diajukan
            </span>
            <h1 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
              Ada yang ingin kamu <span className="italic text-gold">tanyakan?</span>
            </h1>
            <p className="mt-4 max-w-xl text-paper/80">
              Kami rangkum jawaban dari pertanyaan yang paling sering datang soal produk, pemesanan, dan layanan Rona Draad.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start lg:gap-14">
          {/* Accordion */}
          <ul className="space-y-4">
            {faqItems.map((f, i) => {
              const isOpen = open === i;
              return (
                <li
                  key={f.q}
                  className={`overflow-hidden rounded-3xl border bg-white transition-all duration-300 ease-out-soft ${
                  isOpen ? 'border-gold shadow-[0_12px_32px_-14px_rgba(19,48,95,0.35)]' : 'border-line hover:border-gold/60'}`
                  }>
                  
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-btn-${i}`}
                    className="flex w-full items-center gap-4 p-5 text-left sm:gap-5 sm:p-6">
                    
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl font-display text-lg transition-colors duration-300 ${
                      isOpen ? 'bg-gold text-navy-dark' : 'bg-sand text-navy'}`
                      }>
                      
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold text-gold-dark">{f.tag}</span>
                      <span className="mt-0.5 block font-semibold leading-snug text-navy sm:text-lg">{f.q}</span>
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                      isOpen ? 'rotate-180 bg-navy text-cream' : 'bg-cream text-navy'}`
                      }>
                      
                      <ChevronDownIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen &&
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-btn-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                      className="overflow-hidden">
                      
                        {/* Jawaban menjorok ke dalam, sejajar dengan teks pertanyaan */}
                        <div className="pb-6 pl-[4.75rem] pr-5 sm:pb-7 sm:pl-[5.75rem] sm:pr-8">
                          <p className="border-l-2 border-gold pl-4 text-[15px] leading-relaxed text-muted">{f.a}</p>
                        </div>
                      </motion.div>
                    }
                  </AnimatePresence>
                </li>);

            })}
          </ul>

          {/* Side card */}
          <aside className="relative overflow-hidden rounded-3xl bg-sand bg-knit p-7 lg:sticky lg:top-28">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-panel text-gold">
              <WhatsAppIcon className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl leading-tight text-navy">Belum menemukan jawabannya?</h2>
            <p className="mt-2 text-sm text-muted">Tanyakan langsung ke tim kami. Kami balas cepat di jam kerja.</p>
            <a
              href={buildWhatsAppLink('Halo Rona Draad, saya punya pertanyaan yang belum terjawab di halaman FAQ.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-navy text-sm font-semibold text-cream transition-colors duration-150 hover:bg-navy-light">
              
              <WhatsAppIcon className="h-4 w-4" />
              Chat via WhatsApp
            </a>
          </aside>
        </div>
      </section>
    </>);

}
