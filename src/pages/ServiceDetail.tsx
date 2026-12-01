import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRightIcon, CheckIcon } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactForm } from '../components/ContactForm';
import { FaqList } from '../components/FaqList';
import { WholesaleCalculator } from '../components/WholesaleCalculator';
import { WhatsAppIcon } from '../components/SocialIcons';
import { services } from '../data/services';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { NotFound } from './NotFound';

export function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);
  if (!service) return <NotFound />;
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Layanan', to: '/layanan' }, { label: service.title }]} />

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-8 sm:px-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="text-sm font-semibold text-gold-dark">{service.tagline}</p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-navy sm:text-6xl">{service.title}</h1>
          {service.intro.map((p) => <p key={p} className="mt-4 leading-relaxed text-muted">{p}</p>)}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={buildWhatsAppLink(`Halo Rona Draad, saya tertarik dengan layanan ${service.title}.`)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-navy px-6 text-sm font-semibold text-cream transition-colors duration-150 hover:bg-navy-light">
              <WhatsAppIcon className="h-4 w-4" />
              Konsultasi via WhatsApp
            </a>
            <a href="#paket" className="inline-flex h-12 items-center whitespace-nowrap rounded-full border border-navy px-6 text-sm font-semibold text-navy transition-colors duration-150 hover:bg-sand">
              {service.packagesTitle}
            </a>
          </div>
        </div>
        <img src={service.image} alt={service.title} className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <dl className="grid grid-cols-3 divide-x divide-line rounded-3xl bg-sand py-6">
          {service.highlights.map((h) =>
          <div key={h.label} className="px-3 text-center sm:px-6">
              <dt className="text-xs text-muted sm:text-sm">{h.label}</dt>
              <dd className="mt-1 font-display text-xl text-navy sm:text-3xl">{h.value}</dd>
            </div>
          )}
        </dl>
      </div>

      <section aria-labelledby="steps-heading" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <h2 id="steps-heading" className="font-display text-3xl text-navy sm:text-4xl">Alur layanan</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
          {service.steps.map((s, i) =>
          <li key={s.title} className="relative md:pt-10">
              <span className="absolute left-0 top-4 hidden h-px w-full border-t-2 border-dashed border-gold/60 md:block" aria-hidden="true" />
              <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full bg-panel font-display text-lg text-gold-light md:absolute md:top-0">{i + 1}</span>
              <h3 className="mt-3 font-semibold text-navy md:mt-4">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          )}
        </ol>
      </section>

      <section id="paket" aria-labelledby="pkg-heading" className="scroll-mt-24 bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <h2 id="pkg-heading" className="font-display text-3xl text-navy sm:text-4xl">{service.packagesTitle}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {service.packages.map((p, i) =>
            <div key={p.name} className={`flex flex-col rounded-3xl p-7 ${i === 1 ? 'bg-panel text-paper' : 'bg-cream'}`}>
                <h3 className={`font-semibold ${i === 1 ? 'text-gold-light' : 'text-navy'}`}>{p.name}</h3>
                <p className="mt-3 font-display text-3xl">{p.price}</p>
                <p className={`mt-1 text-sm ${i === 1 ? 'text-paper/70' : 'text-muted'}`}>{p.note}</p>
                <ul className={`mt-6 space-y-2.5 border-t pt-5 ${i === 1 ? 'border-paper/15' : 'border-line'}`}>
                  {p.features.map((f) =>
                <li key={f} className="flex gap-2 text-sm"><CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />{f}</li>
                )}
                </ul>
                <div className="mt-auto pt-7">
                  <a href={buildWhatsAppLink(`Halo Rona Draad, saya tertarik dengan ${service.title} — ${p.name}.`)} target="_blank" rel="noopener noreferrer" className={`inline-flex h-11 w-full items-center justify-center whitespace-nowrap rounded-full text-sm font-semibold transition-colors duration-150 ${i === 1 ? 'bg-gold text-navy-dark hover:bg-gold-light' : 'border border-navy text-navy hover:bg-sand'}`}>
                    Pilih {p.name}
                  </a>
                </div>
              </div>
            )}
          </div>
          {service.slug === 'grosir' &&
          <div className="mt-10"><WholesaleCalculator /></div>
          }
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-20">
        <div>
          <h2 className="font-display text-3xl text-navy sm:text-4xl">Pertanyaan umum</h2>
          <div className="mt-8"><FaqList faqs={service.faqs} /></div>
          <div className="mt-10">
            <p className="text-sm font-semibold text-ink">Layanan lainnya</p>
            <ul className="mt-3 space-y-2">
              {others.map((o) =>
              <li key={o.slug}>
                  <Link to={`/layanan/${o.slug}`} className="group inline-flex items-center gap-2 font-display text-xl text-navy">
                    {o.title}
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-out-soft group-hover:translate-x-1" />
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>
        <ContactForm key={service.slug} defaultPurpose={service.purpose} title={`Daftar / tanya ${service.title}`} />
      </section>
    </>);

}