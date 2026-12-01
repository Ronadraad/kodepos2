import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SearchXIcon } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { PromoBanner } from '../components/PromoBanner';
import { categories, products } from '../data/products';
import { catalogPromo, catalogTopPromo } from '../data/promos';
import type { CategoryId } from '../types/product';

type Sort = 'populer' | 'termurah' | 'termahal' | 'rating';

export function Catalog() {
  const [params, setParams] = useSearchParams();
  const [sort, setSort] = useState<Sort>('populer');
  const q = params.get('q')?.trim() ?? '';
  const kategori = params.get('kategori') as CategoryId | null ?? null;
  const promoOnly = params.get('promo') === '1';
  const activeCat = categories.find((c) => c.id === kategori);

  const list = useMemo(() => {
    const needle = q.toLowerCase();
    const filtered = products.filter((p) => {
      if (kategori && p.category !== kategori) return false;
      if (promoOnly && !p.originalPrice) return false;
      if (!needle) return true;
      const cat = categories.find((c) => c.id === p.category)?.label ?? '';
      return `${p.name} ${p.short} ${cat}`.toLowerCase().includes(needle);
    });
    const sorted = [...filtered];
    if (sort === 'termurah') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'termahal') sorted.sort((a, b) => b.price - a.price);
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    if (sort === 'populer') sorted.sort((a, b) => b.reviews - a.reviews);
    return sorted;
  }, [q, kategori, promoOnly, sort]);

  const setCategory = (id: CategoryId | null) => {
    const next = new URLSearchParams(params);
    if (id) next.set('kategori', id);else
    next.delete('kategori');
    next.delete('promo');
    setParams(next);
  };

  const title = promoOnly ? 'Produk Promo' : activeCat ? activeCat.label : 'Katalog Produk';
  const first = list.slice(0, 8);
  const rest = list.slice(8);

  return (
    <>
      <Breadcrumbs items={activeCat ? [{ label: 'Katalog', to: '/katalog' }, { label: activeCat.label }] : [{ label: promoOnly ? 'Promo' : 'Katalog' }]} />
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8 lg:pb-20">
        <PromoBanner promo={catalogTopPromo} wide />

        <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-display text-4xl text-navy sm:text-5xl">{title}</h1>
            <p className="mt-2 text-sm text-muted" aria-live="polite">
              {q ? <>Hasil pencarian “<span className="font-semibold text-ink">{q}</span>” · </> : null}
              {list.length} produk
            </p>
          </div>
          <label className="flex items-center gap-2 text-sm text-muted">
            Urutkan
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink focus:border-navy focus:outline-none">
              <option value="populer">Terpopuler</option>
              <option value="rating">Rating tertinggi</option>
              <option value="termurah">Harga terendah</option>
              <option value="termahal">Harga tertinggi</option>
            </select>
          </label>
        </div>

        <div className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <button onClick={() => setCategory(null)} className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-150 ${!kategori && !promoOnly ? 'border-navy bg-navy text-cream' : 'border-line bg-white text-ink hover:border-navy'}`}>
            Semua
          </button>
          {categories.map((c) =>
          <button key={c.id} onClick={() => setCategory(c.id)} className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-150 ${kategori === c.id ? 'border-navy bg-navy text-cream' : 'border-line bg-white text-ink hover:border-navy'}`}>
              {c.label}
            </button>
          )}
        </div>

        {list.length === 0 ?
        <div className="mt-12 flex flex-col items-center rounded-3xl bg-white px-6 py-16 text-center">
            <SearchXIcon className="h-10 w-10 text-gold-dark" />
            <h2 className="mt-4 font-display text-2xl text-navy">Produk belum ditemukan</h2>
            <p className="mt-1 max-w-sm text-sm text-muted">Coba kata kunci lain, atau pesan rajutan kustom sesuai keinginanmu.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/katalog" className="rounded-full border border-navy px-5 py-2.5 text-sm font-semibold text-navy">Lihat Semua</Link>
              <Link to="/layanan/pesanan-kustom" className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-cream">Pesanan Kustom</Link>
            </div>
          </div> :

        <>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
              {first.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
            <div className="my-12">
              <PromoBanner promo={catalogPromo} wide />
            </div>
            {rest.length > 0 &&
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
                {rest.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
              </div>
          }
          </>
        }
      </div>
    </>);

}