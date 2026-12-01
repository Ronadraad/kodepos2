import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightIcon, HeartHandshakeIcon, ShieldCheckIcon, TruckIcon } from 'lucide-react';
import { WhatsAppIcon } from '../SocialIcons';
import { images } from '../../data/products';
import { buildWhatsAppLink } from '../../utils/whatsapp';

const trust = [
{ Icon: HeartHandshakeIcon, title: '100% Handmade', text: 'Dirajut perajin lokal' },
{ Icon: TruckIcon, title: 'Kirim Nasional', text: 'Dikemas rapi & aman' },
{ Icon: ShieldCheckIcon, title: 'Bayar Aman', text: 'Transfer, QRIS, COD' }];


const heroEase = [0.23, 1, 0.32, 1] as const;
const rise = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: heroEase, delay: 0.08 * i }
});

export function Hero() {
  return (
    <section className="relative bg-cream">
      <div className="grid lg:min-h-[640px] lg:grid-cols-2">
        <div className="bg-knit relative flex items-center px-5 pb-16 pt-12 sm:px-8 lg:pb-32 lg:pt-16">
          <div className="mx-auto w-full max-w-xl lg:ml-auto lg:mr-12">
            <motion.p {...rise(0)} className="text-sm font-semibold text-gold-dark">Koleksi rajut handmade dari Madiun</motion.p>
            <motion.h1 {...rise(1)} className="mt-4 font-display text-[44px] leading-[1.05] text-navy sm:text-6xl xl:text-[68px]">
              Rasakan{' '}
              <span className="relative inline-block italic">
                Nostalgia
                <svg viewBox="0 0 220 18" className="absolute -bottom-2 left-0 h-3 w-full text-gold" fill="none" aria-hidden="true">
                  <path d="M2 12C40 2 70 16 110 9s70-4 108 2" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>{' '}
              Bersama Rona Draad
            </motion.h1>
            <motion.p {...rise(2)} className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Tas, pakaian, aksesoris, dan dekorasi rajut yang dibuat dengan tangan — hangat seperti kenangan di rumah nenek, tetap serasi untuk gaya masa kini.
            </motion.p>
            <motion.div {...rise(3)} className="mt-8 flex flex-wrap gap-3">
              <Link to="/katalog" className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-navy px-6 text-sm font-semibold text-cream transition-colors duration-150 hover:bg-navy-light">
                Belanja Sekarang
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppLink('Halo Rona Draad, saya ingin bertanya tentang produk rajutan.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full border border-navy px-6 text-sm font-semibold text-navy transition-colors duration-150 hover:bg-navy hover:text-cream">
                
                <WhatsAppIcon className="h-4 w-4" />
                Hubungi Kami
              </a>
            </motion.div>
            <motion.ul {...rise(4)} className="mt-10 grid grid-cols-3 gap-3 border-t border-line pt-6">
              {trust.map(({ Icon, title, text }) =>
              <li key={title} className="flex flex-col gap-2 sm:flex-row sm:items-start">
                  <Icon className="h-5 w-5 shrink-0 text-navy" strokeWidth={1.6} aria-hidden="true" />
                  <span>
                    <span className="block text-xs font-semibold text-navy sm:text-sm">{title}</span>
                    <span className="block text-xs text-muted">{text}</span>
                  </span>
                </li>
              )}
            </motion.ul>
          </div>
        </div>
        <div className="relative h-[460px] sm:h-[560px] lg:h-auto">
          <motion.img initial={{ scale: 1.08, opacity: 0.6 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2, ease: heroEase }} src={images.hero} alt="Perempuan mengenakan kardigan granny square dan tas rajut kuning Rona Draad" className="absolute inset-0 h-full w-full object-cover object-[50%_25%]" />
        </div>
      </div>
    </section>);

}