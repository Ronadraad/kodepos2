import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckIcon, MinusIcon, PlusIcon, ShoppingBagIcon } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { StarRating } from '../components/StarRating';
import { FeatureStrip } from '../components/FeatureStrip';
import { WhatsAppIcon } from '../components/SocialIcons';
import { useCart } from '../contexts/CartContext';
import { LikeButton } from '../components/LikeButton';
import { categories, products } from '../data/products';
import { formatRupiah } from '../utils/currency';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { imageForColor, swatchBackground } from '../utils/colors';
import { NotFound } from './NotFound';

export function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addItem, openCheckout } = useCart();
  const [imgIdx, setImgIdx] = useState(0);
  const [color, setColor] = useState<string | null>(null);
  const [qty, setQty] = useState(1);

  // Pindah ke produk lain → kembali ke warna & foto awal
  useEffect(() => {
    setColor(null);
    setImgIdx(0);
  }, [id]);

  if (!product) return <NotFound />;

  const cat = categories.find((c) => c.id === product.category);
  const chosen = color ?? product.colors[0];
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).concat(products.filter((p) => p.category !== product.category)).slice(0, 4);
  const colorImage = imageForColor(product, chosen);
  // Foto pertama galeri selalu mengikuti warna yang dipilih
  const gallery = [colorImage, ...product.gallery.slice(1)];
  const mainImage = gallery[imgIdx] ?? colorImage;

  const buyNow = () => {
    addItem(product, qty, chosen, true);
    openCheckout();
  };

  return (
    <>
      <Breadcrumbs items={[{ label: 'Katalog', to: '/katalog' }, { label: cat?.label ?? '', to: `/katalog?kategori=${product.category}` }, { label: product.name }]} />
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col-reverse gap-4 sm:flex-row">
            <div className="flex gap-3 sm:flex-col" role="tablist" aria-label="Galeri foto produk">
              {gallery.map((g, i) =>
              <button key={`${i}-${g}`} role="tab" aria-selected={imgIdx === i} aria-label={`Foto ${i + 1}`} onClick={() => setImgIdx(i)} className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-colors duration-150 ${imgIdx === i ? 'border-navy' : 'border-transparent'}`}>
                  <img src={g} alt="" className="h-full w-full object-cover" />
                </button>
              )}
            </div>
            <div className="flex-1 overflow-hidden rounded-3xl bg-sand">
              <img key={mainImage} src={mainImage} alt={`${product.name} warna ${chosen}`} className="color-fade aspect-square w-full object-cover" />
            </div>
          </div>

          <div>
            {product.badge && <span className="inline-block rounded-full bg-gold px-3 py-1 text-xs font-semibold text-navy-dark">{product.badge}</span>}
            <h1 className="mt-3 font-display text-4xl leading-tight text-navy sm:text-5xl">{product.name}</h1>
            <div className="mt-3 flex items-center gap-2 text-sm text-muted">
              <StarRating rating={product.rating} size="h-4 w-4" />
              <span>{product.rating.toString().replace('.', ',')} · {product.reviews} ulasan</span>
            </div>
            <div className="mt-5 flex items-baseline gap-3">
              <p className="text-3xl font-semibold text-navy">{formatRupiah(product.price)}</p>
              {product.originalPrice && <p className="text-lg text-muted line-through">{formatRupiah(product.originalPrice)}</p>}
            </div>
            <p className="mt-4 text-muted">{product.short}</p>

            <fieldset className="mt-6">
              <legend className="text-sm font-semibold text-ink">Warna: <span className="font-normal text-muted">{chosen}</span></legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.colors.map((c) =>
                <button key={c} type="button" onClick={() => { setColor(c); setImgIdx(0); }} aria-pressed={chosen === c} className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors duration-150 ${chosen === c ? 'border-navy bg-navy text-cream' : 'border-line bg-white text-ink hover:border-navy'}`}>
                    <span aria-hidden="true" className="h-4 w-4 shrink-0 rounded-full border border-black/15" style={{ background: swatchBackground(c) }} />
                    {c}
                  </button>
                )}
              </div>
            </fieldset>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex h-12 items-center rounded-full border border-line bg-white">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Kurangi jumlah" className="grid h-12 w-11 place-items-center text-navy"><MinusIcon className="h-4 w-4" /></button>
                <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Tambah jumlah" className="grid h-12 w-11 place-items-center text-navy"><PlusIcon className="h-4 w-4" /></button>
              </div>
              <button type="button" onClick={() => addItem(product, qty, chosen)} className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-navy px-6 text-sm font-semibold text-navy transition-colors duration-150 hover:bg-sand">
                <ShoppingBagIcon className="h-4 w-4" />
                Tambah ke Keranjang
              </button>
              <LikeButton product={product} />
            </div>
            <button type="button" onClick={buyNow} className="mt-3 h-12 w-full rounded-full bg-navy text-sm font-semibold text-cream transition-colors duration-150 hover:bg-navy-light">
              Beli Sekarang
            </button>
            <a href={buildWhatsAppLink(`Halo Rona Draad, saya ingin bertanya tentang ${product.name} (warna ${chosen}).`)} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex w-full items-center justify-center gap-2 text-sm font-semibold text-navy underline-offset-4 hover:underline">
              <WhatsAppIcon className="h-4 w-4" />
              Tanya produk ini via WhatsApp
            </a>

            <div className="mt-8 border-t border-line pt-6">
              <h2 className="text-sm font-semibold text-ink">Detail produk</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {product.details.map((d) =>
                <li key={d} className="flex gap-2 text-sm text-muted"><CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />{d}</li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <article className="mt-16 grid gap-8 rounded-3xl bg-sand bg-knit p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <img src={product.gallery[1] ?? product.image} alt={`${product.name} dalam suasana sehari-hari`} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
          <div>
            <p className="text-sm font-semibold text-gold-dark">Cerita di balik karya</p>
            <h2 className="mt-2 font-display text-3xl text-navy">Setiap simpul punya kisah</h2>
            <p className="mt-4 leading-relaxed text-ink/80">{product.story}</p>
            <Link to="/layanan/pesanan-kustom" className="mt-5 inline-block text-sm font-semibold text-navy underline underline-offset-4">
              Ingin warna atau ukuran lain? Pesan kustom
            </Link>
          </div>
        </article>

        <div className="mt-10"><FeatureStrip /></div>

        <section aria-labelledby="related-heading" className="mt-16">
          <h2 id="related-heading" className="font-display text-3xl text-navy">Mungkin kamu juga suka</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      </div>
    </>);

}