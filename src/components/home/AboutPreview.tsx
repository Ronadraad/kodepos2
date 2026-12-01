import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { images } from '../../data/products';
import { aboutStats } from '../../data/about';

export function AboutPreview() {
  return (
    <section aria-labelledby="about-preview-heading" className="bg-knit-light bg-panel text-paper">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="relative">
          <img src={images.hands} alt="Tangan perajin merajut benang navy dan kuning" loading="lazy" className="aspect-[4/5] w-full max-w-md rounded-[2rem] object-cover lg:max-w-none" />
          <div className="absolute -bottom-6 right-0 hidden w-48 rounded-2xl bg-cream p-5 text-navy sm:block lg:-right-6">
            <p className="font-display text-4xl leading-none">12</p>
            <p className="mt-1 text-sm text-muted">ibu rumah tangga perajin di sekitar Madiun</p>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-gold-light">Tentang Rona Draad</p>
          <h2 id="about-preview-heading" className="mt-2 font-display text-3xl leading-tight sm:text-5xl">Rona berarti warna. Draad berarti benang.</h2>
          <p className="mt-5 text-paper/80 leading-relaxed">
            Berawal dari hobi merajut di teras rumah, Rona Draad tumbuh menjadi usaha rumahan yang memberdayakan perajin lokal. Kami merajut ulang kenangan masa kecil menjadi produk yang berguna, cantik, dan bernilai.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-paper/15 pt-6">
            {aboutStats.slice(0, 3).map((s) =>
            <div key={s.label}>
                <dt className="text-xs text-paper/70">{s.label}</dt>
                <dd className="font-display text-3xl text-gold-light">{s.value}</dd>
              </div>
            )}
          </dl>
          <Link to="/tentang" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-gold px-6 text-sm font-semibold text-navy-dark transition-colors duration-150 hover:bg-gold-light">
            Kenali Kami Lebih Dekat
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>);

}