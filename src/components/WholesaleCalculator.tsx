import React, { useState } from 'react';
import { CalculatorIcon } from 'lucide-react';
import { products } from '../data/products';
import { wholesaleTiers } from '../data/services';
import { formatRupiah } from '../utils/currency';
import { openWhatsApp } from '../utils/whatsapp';

export function WholesaleCalculator() {
  const [productId, setProductId] = useState(products[0].id);
  const [qty, setQty] = useState(50);

  const product = products.find((p) => p.id === productId) ?? products[0];
  const safeQty = Math.max(1, Math.floor(qty) || 1);
  const tier = wholesaleTiers.find((t) => safeQty >= t.min && (t.max === null || safeQty <= t.max)) ?? wholesaleTiers[0];
  const unit = Math.round(product.price * (1 - tier.discount));
  const total = unit * safeQty;
  const saved = product.price * safeQty - total;

  const request = () =>
  openWhatsApp(
    `Halo Rona Draad, saya ingin minta penawaran grosir:\nProduk: ${product.name}\nJumlah: ${safeQty} pcs\nEstimasi: ${formatRupiah(total)} (${tier.name})`
  );

  return (
    <div className="grid overflow-hidden rounded-3xl bg-white lg:grid-cols-[1.1fr_1fr]">
      <div className="p-6 sm:p-8">
        <div className="flex items-center gap-2 text-gold-dark">
          <CalculatorIcon className="h-5 w-5" aria-hidden="true" />
          <span className="text-sm font-semibold">Kalkulator grosir</span>
        </div>
        <h3 className="mt-2 font-display text-2xl text-navy">Hitung estimasi pesananmu</h3>
        <div className="mt-6 space-y-5">
          <div>
            <label htmlFor="wc-product" className="text-sm font-medium text-ink">Produk</label>
            <select id="wc-product" value={productId} onChange={(e) => setProductId(e.target.value)} className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15">
              {products.map((p) => <option key={p.id} value={p.id}>{p.name} — {formatRupiah(p.price)}</option>)}
            </select>
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="wc-qty" className="text-sm font-medium text-ink">Jumlah (pcs)</label>
              <input type="number" min={1} max={500} value={qty} onChange={(e) => setQty(Number(e.target.value))} aria-label="Jumlah pcs" className="w-20 rounded-lg border border-line px-2 py-1 text-right text-sm focus:border-navy focus:outline-none" />
            </div>
            <input id="wc-qty" type="range" min={1} max={300} value={Math.min(safeQty, 300)} onChange={(e) => setQty(Number(e.target.value))} className="mt-3 w-full accent-navy" />
            <div className="mt-1 flex justify-between text-xs text-muted"><span>1</span><span>100</span><span>300+</span></div>
          </div>
        </div>
      </div>
      <div className="flex flex-col bg-panel p-6 text-paper sm:p-8">
        <p className="text-sm text-paper/70">Tingkat harga</p>
        <p className="font-display text-3xl text-gold-light">{tier.name}{tier.discount > 0 && ` · −${tier.discount * 100}%`}</p>
        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between"><dt className="text-paper/70">Harga satuan</dt><dd className="font-semibold">{formatRupiah(unit)}</dd></div>
          <div className="flex justify-between"><dt className="text-paper/70">Hemat</dt><dd className="font-semibold">{formatRupiah(saved)}</dd></div>
          <div className="flex justify-between border-t border-paper/15 pt-3"><dt className="text-paper/70">Estimasi total</dt><dd className="text-xl font-semibold">{formatRupiah(total)}</dd></div>
        </dl>
        {tier.discount === 0 && <p className="mt-4 text-xs text-paper/70">Pesan minimal 24 pcs untuk mendapatkan harga reseller.</p>}
        <div className="mt-auto pt-6">
          <button type="button" onClick={request} className="h-12 w-full rounded-full bg-gold text-sm font-semibold text-navy-dark transition-colors duration-150 hover:bg-gold-light">
            Minta Penawaran via WhatsApp
          </button>
        </div>
      </div>
    </div>);

}