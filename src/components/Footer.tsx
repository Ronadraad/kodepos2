import React from 'react';
import { Link } from 'react-router-dom';
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import { Logo } from './Logo';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './SocialIcons';
import { categories } from '../data/products';
import { services } from '../data/services';
import { openingHours, site } from '../data/site';
import { buildWhatsAppLink } from '../utils/whatsapp';

const linkCls = 'text-sm text-paper/75 transition-colors duration-150 hover:text-gold-light';

export function Footer() {
  return (
    <footer className="bg-knit-light bg-navy-dark text-paper">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" aria-label="Rona Draad — Beranda" className="inline-block rounded-2xl bg-paper px-3 py-1">
              <Logo adaptive={false} className="h-14 w-[104px]" />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-paper/75">
              Kerajinan rajut handmade dari Madiun. Setiap simpul membawa cerita, warna, dan kenangan.
            </p>
            <div className="mt-5 flex gap-2">
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram Rona Draad" className="grid h-10 w-10 place-items-center rounded-full border border-paper/20 transition-colors duration-150 hover:border-gold hover:text-gold-light">
                <InstagramIcon />
              </a>
              <a href={site.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok Rona Draad" className="grid h-10 w-10 place-items-center rounded-full border border-paper/20 transition-colors duration-150 hover:border-gold hover:text-gold-light">
                <TikTokIcon className="h-4 w-4" />
              </a>
              <a href={buildWhatsAppLink('Halo Rona Draad!')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Rona Draad" className="grid h-10 w-10 place-items-center rounded-full border border-paper/20 transition-colors duration-150 hover:border-gold hover:text-gold-light">
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-1 lg:col-span-2">
            <div>
              <h3 className="text-sm font-semibold text-gold-light">Belanja</h3>
              <ul className="mt-4 space-y-2.5">
                <li><Link to="/katalog" className={linkCls}>Semua Produk</Link></li>
                {categories.map((c) =>
                <li key={c.id}><Link to={`/katalog?kategori=${c.id}`} className={linkCls}>{c.label}</Link></li>
                )}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gold-light">Layanan & Info</h3>
              <ul className="mt-4 space-y-2.5">
                {services.map((s) =>
                <li key={s.slug}><Link to={`/layanan/${s.slug}`} className={linkCls}>{s.title}</Link></li>
                )}
                <li><Link to="/tentang" className={linkCls}>Tentang Kami</Link></li>
                <li><Link to="/pesanan" className={linkCls}>Riwayat Pesanan</Link></li>
                <li><Link to="/faq" className={linkCls}>FAQ</Link></li>
                <li><Link to="/kontak" className={linkCls}>Kontak</Link></li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gold-light">Hubungi Kami</h3>
            <ul className="mt-4 space-y-3 text-sm text-paper/80">
              <li className="flex gap-3"><PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" /><a href={site.phoneHref} className="hover:text-gold-light">{site.phoneDisplay}</a></li>
              <li className="flex gap-3"><MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" /><a href={`mailto:${site.email}`} className="hover:text-gold-light">{site.email}</a></li>
              <li className="flex gap-3"><ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{openingHours.map((h) => <span key={h.day} className="block">{h.day}: {h.time}</span>)}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-3xl border border-paper/15 md:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col justify-center gap-3 bg-panel p-6 sm:p-8">
            <MapPinIcon className="h-6 w-6 text-gold" aria-hidden="true" />
            <h3 className="font-display text-2xl">Studio Rona Draad</h3>
            <p className="text-sm text-paper/80">{site.address}</p>
            <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex w-fit items-center rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy-dark transition-colors duration-150 hover:bg-gold-light">
              Buka di Google Maps
            </a>
          </div>
          <iframe
            title="Peta lokasi Rona Draad"
            src={site.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-64 w-full border-0 md:h-full md:min-h-[260px]" />
          
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-paper/15 pt-6 text-sm text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Rona Draad. Hak cipta dilindungi.</p>
          <div className="flex gap-5">
            <Link to="/kebijakan-privasi" className="hover:text-gold-light">Kebijakan Privasi</Link>
            <Link to="/syarat-ketentuan" className="hover:text-gold-light">Syarat & Ketentuan</Link>
          </div>
        </div>
      </div>
    </footer>);

}