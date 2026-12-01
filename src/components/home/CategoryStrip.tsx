import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../../data/products';

export function CategoryStrip() {
  return (
    <div className="relative z-10 mx-auto -mt-14 max-w-6xl px-5 sm:px-8">
      <nav aria-label="Kategori produk" className="no-scrollbar flex gap-4 overflow-x-auto rounded-3xl bg-white px-5 py-5 shadow-[0_12px_40px_-16px_rgba(19,48,95,0.25)] sm:justify-between sm:px-8">
        {categories.map((c) =>
        <Link key={c.id} to={`/katalog?kategori=${c.id}`} className="group flex w-20 shrink-0 flex-col items-center gap-2 sm:w-24">
            <span className="block h-16 w-16 overflow-hidden rounded-full bg-sand ring-2 ring-transparent transition-[box-shadow] duration-150 group-hover:ring-gold sm:h-20 sm:w-20">
              <img src={c.image} alt="" className="h-full w-full object-cover" />
            </span>
            <span className="text-center text-xs font-medium text-ink sm:text-sm">{c.label}</span>
          </Link>
        )}
        <Link to="/katalog?promo=1" className="group flex w-20 shrink-0 flex-col items-center gap-2 sm:w-24">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-panel font-display text-lg text-gold-light ring-2 ring-transparent transition-[box-shadow] duration-150 group-hover:ring-gold sm:h-20 sm:w-20">
            Promo
          </span>
          <span className="text-center text-xs font-medium text-ink sm:text-sm">Diskon</span>
        </Link>
      </nav>
    </div>);

}