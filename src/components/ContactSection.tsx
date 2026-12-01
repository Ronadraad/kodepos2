import React from 'react';
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import { ContactForm } from './ContactForm';
import { images } from '../data/products';
import { openingHours, site } from '../data/site';

export function ContactSection({ headingLevel = 'h2' }: {headingLevel?: 'h1' | 'h2';}) {
  const Heading = headingLevel;
  return (
    <section aria-labelledby="contact-heading" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
        <div>
          <p className="mb-2 text-sm font-semibold text-gold-dark">Hubungi kami</p>
          <Heading id="contact-heading" className="font-display text-3xl leading-tight text-navy sm:text-4xl">
            Ada pertanyaan atau ingin pesan khusus?
          </Heading>
          <p className="mt-3 text-muted">Tim kami siap membantu memilih produk, menghitung pesanan grosir, hingga mendaftarkanmu ke kelas merajut.</p>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            <li className="flex gap-3">
              <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
              <div><p className="text-sm font-semibold text-navy">Telepon / WhatsApp</p><a href={site.phoneHref} className="text-sm text-muted hover:text-navy">{site.phoneDisplay}</a></div>
            </li>
            <li className="flex gap-3">
              <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
              <div><p className="text-sm font-semibold text-navy">Email</p><a href={`mailto:${site.email}`} className="text-sm text-muted hover:text-navy">{site.email}</a></div>
            </li>
            <li className="flex gap-3">
              <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
              <div><p className="text-sm font-semibold text-navy">Jam operasional</p>{openingHours.map((h) => <p key={h.day} className="text-sm text-muted">{h.day}: {h.time}</p>)}</div>
            </li>
            <li className="flex gap-3">
              <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
              <div><p className="text-sm font-semibold text-navy">Alamat</p><a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-navy">{site.address}</a></div>
            </li>
          </ul>
          <img src={images.studio} alt="Studio rajut Rona Draad dengan rak benang warna-warni" loading="lazy" className="mt-8 hidden aspect-[16/9] w-full rounded-3xl object-cover lg:block" />
        </div>
        <ContactForm />
      </div>
    </section>);

}