import React, { useState } from 'react';
import { ProductCard } from '../ProductCard';
import { SectionHeading } from '../SectionHeading';
import { categories, products } from '../../data/products';
import type { CategoryId } from '../../types/product';

export function BestSellers() {
  const [active, setActive] = useState<CategoryId | 'semua'>('semua');
  const list = (active === 'semua' ? products : products.filter((p) => p.category === active)).slice(0, 8);

  return (
    <section aria-labelledby="best-heading" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
      <SectionHeading eyebrow="Paling disayang" title="Rajutan Favorit Pelanggan" action={{ label: 'Lihat Semua Produk', to: '/katalog' }} />
      <div role="tablist" aria-label="Filter kategori" className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        {[{ id: 'semua' as const, label: 'Semua' }, ...categories].map((c) =>
        <button
          key={c.id}
          role="tab"
          aria-selected={active === c.id}
          onClick={() => setActive(c.id)}
          className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-150 ${
          active === c.id ? 'border-navy bg-navy text-cream' : 'border-line bg-white text-ink hover:border-navy'}`
          }>
          
            {c.label}
          </button>
        )}
      </div>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
        {list.map((p, i) =>
        <ProductCard key={p.id} product={p} index={i} />
        )}
      </div>
    </section>);

}