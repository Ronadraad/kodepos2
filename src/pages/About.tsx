import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { WhatsAppIcon } from '../components/SocialIcons';
import { aboutStats, craftProcess, goals } from '../data/about';
import { images } from '../data/products';
import { buildWhatsAppLink } from '../utils/whatsapp';

const gallery = [images.cardigan, images.tote, images.amigurumi, images.cushion, images.bucket, images.doily];

export function About() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Tentang Kami' }]} />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-8 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:pb-24">
        <div className="relative mx-auto w-full max-w-lg pb-16 pr-10 sm:pb-20 sm:pr-16 lg:max-w-none">
          <img src={images.hands} alt="Perajin Rona Draad sedang merajut" className="aspect-[4/5] w-full rounded-[2rem] object-cover" />
          <img src={images.studio} alt="Rak benang di studio Rona Draad" className="absolute bottom-0 right-0 w-1/2 rounded-3xl border-[6px] border-cream object-cover" />
          <div className="absolute left-5 top-5 rounded-2xl bg-cream/95 px-4 py-3">
            <p className="font-display text-2xl leading-none text-navy">Madiun</p>
            <p className="text-xs text-muted">Jawa Timur</p>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-gold-dark">Tentang Rona Draad</p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-navy sm:text-5xl">Merajut warna, merajut kenangan</h1>
          <p className="mt-5 leading-relaxed text-muted">
            <span className="font-semibold text-navy">Rona</span> berarti warna, sementara <span className="font-semibold text-navy">draad</span> — kata yang diwariskan dari bahasa Belanda — berarti benang. Nama ini kami pilih karena rajutan selalu membawa kami pulang pada nostalgia: taplak renda di meja tamu nenek, syal hangat buatan ibu, dan sore yang tenang ditemani hakpen.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Kini Rona Draad menjadi usaha rumahan yang menggandeng ibu-ibu perajin di sekitar Kejuron, Madiun. Setiap produk dirajut tangan, dicek satu per satu, dan dikirim ke pelanggan di seluruh Indonesia.
          </p>
          <blockquote className="mt-8 border-l-4 border-gold pl-5 font-display text-2xl italic leading-snug text-navy">
            “Kami ingin setiap orang bisa merasakan hangatnya karya tangan, di mana pun mereka berada.”
          </blockquote>
        </div>
      </section>

      <section aria-label="Angka Rona Draad" className="bg-knit-light bg-panel text-paper">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-5 py-12 sm:px-8 lg:grid-cols-3 lg:divide-x lg:divide-paper/15">
          {aboutStats.map((s) =>
          <div key={s.label} className="text-center">
              <dd className="font-display text-4xl text-gold-light sm:text-5xl">{s.value}</dd>
              <dt className="mt-1 text-sm text-paper/75">{s.label}</dt>
            </div>
          )}
        </dl>
      </section>

      <section aria-labelledby="goals-heading" className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16 lg:py-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold text-gold-dark">Visi & tujuan</p>
          <h2 id="goals-heading" className="mt-2 font-display text-3xl leading-tight text-navy sm:text-4xl">Mengapa kami merajut</h2>
          <p className="mt-4 text-muted">Lima hal yang menjadi alasan Rona Draad terus tumbuh — untuk perajin, pelanggan, dan lingkungan sekitar.</p>
          <img src={images.decor} alt="Dekorasi rumah rajut Rona Draad" loading="lazy" className="mt-8 hidden aspect-[4/3] w-full rounded-3xl object-cover lg:block" />
        </div>
        <ol className="divide-y divide-line border-y border-line">
          {goals.map((g, i) =>
          <li key={g.title} className="grid grid-cols-[3rem_1fr] gap-4 py-7 sm:grid-cols-[4rem_1fr]">
              <span className="font-display text-4xl leading-none text-gold">{i + 1}</span>
              <div>
                <h3 className="text-lg font-semibold text-navy">{g.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{g.text}</p>
              </div>
            </li>
          )}
        </ol>
      </section>

      <section aria-labelledby="process-heading" className="bg-sand bg-knit">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 id="process-heading" className="font-display text-3xl leading-tight text-navy sm:text-4xl">Dari segulung benang menjadi karya</h2>
            <p className="text-muted">Tidak ada mesin di proses kami. Hanya tangan, hakpen, dan kesabaran.</p>
          </div>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {craftProcess.map((c, i) =>
            <li key={c.title} className="rounded-3xl bg-cream p-7">
                <span className="text-sm font-semibold text-gold-dark">Tahap {i + 1}</span>
                <h3 className="mt-2 font-display text-2xl text-navy">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
              </li>
            )}
          </ol>
          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4 md:grid-cols-6">
            {gallery.map((g) =>
            <img key={g} src={g} alt="" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-panel p-8 text-paper sm:p-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">Ingin berkolaborasi dengan kami?</h2>
            <p className="mt-2 text-paper/75">Reseller, suvenir perusahaan, atau bergabung menjadi perajin — kami senang mendengarnya.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={buildWhatsAppLink('Halo Rona Draad, saya ingin berkolaborasi.')} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-gold px-6 text-sm font-semibold text-navy-dark transition-colors duration-150 hover:bg-gold-light">
              <WhatsAppIcon className="h-4 w-4" />
              Hubungi Kami
            </a>
            <Link to="/katalog" className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full border border-paper/40 px-6 text-sm font-semibold text-paper transition-colors duration-150 hover:border-paper">
              Lihat Katalog
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>);

}