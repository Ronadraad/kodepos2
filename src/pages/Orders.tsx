import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { ArrowRightIcon, InfoIcon, PackageOpenIcon, ReceiptTextIcon, RotateCcwIcon, Trash2Icon } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NextSteps, ReceiptActions, ReceiptCard, StatusBadge } from '../components/Receipt';
import { useCart } from '../contexts/CartContext';
import { useOrders } from '../contexts/OrderContext';
import { products } from '../data/products';
import type { Order } from '../types/order';
import { formatRupiah } from '../utils/currency';
import { formatShortDate, orderQty } from '../utils/order';

const ease = [0.23, 1, 0.32, 1] as const;

/** Tambahkan kembali semua barang pesanan ke keranjang. */
function useReorder() {
  const { addItem, openCart } = useCart();
  return (order: Order) => {
    let added = 0;
    let missing = 0;
    for (const i of order.items) {
      const product = products.find((p) => p.id === i.productId);
      if (!product) {missing += 1;continue;}
      addItem(product, i.qty, product.colors.includes(i.color) ? i.color : product.colors[0], true);
      added += 1;
    }
    if (added > 0) {
      toast.success(`${added} produk dimasukkan ke keranjang`, { action: { label: 'Lihat', onClick: openCart } });
    }
    if (missing > 0) {
      toast.error(`${missing} produk sudah tidak tersedia di katalog.`);
    }
  };
}

function OrderCard({ order, index }: {order: Order;index: number;}) {
  const reorder = useReorder();
  const shown = order.items.slice(0, 4);
  const extra = order.items.length - shown.length;

  return (
    <motion.li
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease, delay: Math.min(index, 6) * 0.05 }}
      className="group flex flex-col rounded-3xl border border-line bg-white p-5 transition-all duration-300 ease-out-soft hover:border-gold hover:shadow-[0_12px_32px_-14px_rgba(19,48,95,0.35)] sm:p-6">
      
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-gold-dark">{formatShortDate(order.createdAt)}</p>
          <h2 className="mt-0.5 break-all font-display text-xl leading-tight text-navy">{order.number}</h2>
        </div>
        <StatusBadge className="bg-gold/15 text-gold-dark" />
      </div>

      <div className="mt-4 flex items-center">
        {shown.map((i, n) =>
        <img key={`${i.productId}__${i.color}`} data-keep src={i.image} alt={i.name} title={i.name} className={`h-14 w-14 rounded-2xl border-2 border-white object-cover ring-1 ring-line ${n > 0 ? '-ml-3' : ''}`} />
        )}
        {extra > 0 &&
        <span className="-ml-3 grid h-14 w-14 place-items-center rounded-2xl border-2 border-white bg-sand text-sm font-semibold text-navy ring-1 ring-line">+{extra}</span>
        }
        <p className="ml-4 min-w-0 text-sm text-muted">
          <span className="block truncate font-medium text-ink">{order.items[0]?.name}{order.items.length > 1 ? ` + ${order.items.length - 1} lainnya` : ''}</span>
          {orderQty(order)} barang
        </p>
      </div>

      <div className="mt-5 flex items-end justify-between border-t border-dashed border-line pt-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Total belanja</p>
          <p className="font-display text-2xl leading-tight text-navy">{formatRupiah(order.subtotal)}</p>
        </div>
        <p className="text-xs text-muted">{order.payment.label}</p>
      </div>

      <div className="mt-5 grid grid-cols-[1fr_auto] gap-2">
        <Link to={`/pesanan/${order.number}`} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-cream transition-colors duration-150 hover:bg-navy-light">
          <ReceiptTextIcon className="h-4 w-4" aria-hidden="true" /> Lihat resi
        </Link>
        <button type="button" onClick={() => reorder(order)} className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-navy transition-colors duration-150 hover:border-gold">
          <RotateCcwIcon className="h-4 w-4" aria-hidden="true" /> Beli lagi
        </button>
      </div>
    </motion.li>);

}

export function Orders() {
  const { orders } = useOrders();
  const totalSpent = orders.reduce((s, o) => s + o.subtotal, 0);
  const totalQty = orders.reduce((s, o) => s + orderQty(o), 0);

  const stats = [
  { label: 'Pesanan', value: String(orders.length) },
  { label: 'Barang dibeli', value: String(totalQty) },
  { label: 'Total belanja', value: formatRupiah(totalSpent) }];


  return (
    <>
      <Breadcrumbs items={[{ label: 'Riwayat Pesanan' }]} />

      <section className="mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8 lg:pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-panel bg-knit-light px-6 py-12 text-paper sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-gold-light/10 blur-3xl" aria-hidden="true" />
          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy-dark/40 px-3.5 py-1.5 text-xs font-semibold text-gold-light">
              <ReceiptTextIcon className="h-4 w-4" aria-hidden="true" />
              Riwayat pembelian
            </span>
            <h1 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
              Semua resi pesananmu, <span className="italic text-gold">tersimpan rapi.</span>
            </h1>
            <p className="mt-4 max-w-xl text-paper/80">
              Buka kembali resi, cetak sebagai PDF, atau pesan ulang karya favoritmu dengan sekali tekan.
            </p>
          </div>

          {orders.length > 0 &&
          <dl className="relative mt-8 grid max-w-2xl grid-cols-3 gap-3">
              {stats.map((s) =>
            <div key={s.label} className="rounded-2xl border border-paper/15 bg-navy-dark/30 px-3 py-3 sm:px-5 sm:py-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-light">{s.label}</dt>
                  <dd className="mt-1 break-words font-display text-lg leading-tight sm:text-2xl">{s.value}</dd>
                </div>
            )}
            </dl>
          }
        </div>

        {orders.length === 0 ?
        <div className="mx-auto mt-12 max-w-md text-center">
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-sand text-gold-dark ring-8 ring-sand/50">
              <PackageOpenIcon className="h-9 w-9" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-3xl text-navy">Belum ada pesanan</h2>
            <p className="mt-2 text-sm text-muted">Setelah kamu checkout, resi pesanan akan muncul di sini secara otomatis.</p>
            <Link to="/katalog" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-navy px-7 text-sm font-semibold text-cream transition-colors duration-150 hover:bg-navy-light">
              Mulai belanja <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div> :

        <>
            <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {orders.map((o, i) => <OrderCard key={o.number} order={o} index={i} />)}
            </ul>
            <p className="mt-8 flex items-start gap-2 text-xs text-muted">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
              Riwayat ini tersimpan di browser perangkat ini. Jika data browser dihapus atau kamu berganti perangkat, riwayat tidak ikut terbawa. Simpan resi pentingmu sebagai PDF.
            </p>
          </>
        }
      </section>
    </>);

}

export function OrderDetail() {
  const { number } = useParams<{number: string;}>();
  const { getOrder, removeOrder } = useOrders();
  const navigate = useNavigate();
  const reorder = useReorder();
  const [confirming, setConfirming] = useState(false);
  const order = number ? getOrder(number) : undefined;

  if (!order) {
    return (
      <>
        <Breadcrumbs items={[{ label: 'Riwayat Pesanan', to: '/pesanan' }, { label: 'Tidak ditemukan' }]} />
        <section className="mx-auto max-w-md px-5 py-20 text-center">
          <h1 className="font-display text-3xl text-navy">Resi tidak ditemukan</h1>
          <p className="mt-2 text-sm text-muted">Resi ini tidak ada di perangkat ini. Mungkin dibuat di perangkat lain atau data browser sudah dihapus.</p>
          <Link to="/pesanan" className="mt-6 inline-flex h-12 items-center rounded-full bg-navy px-7 text-sm font-semibold text-cream hover:bg-navy-light">Kembali ke riwayat</Link>
        </section>
      </>);

  }

  const remove = () => {
    removeOrder(order.number);
    toast.success('Resi dihapus dari riwayat.');
    navigate('/pesanan');
  };

  return (
    <>
      <Breadcrumbs items={[{ label: 'Riwayat Pesanan', to: '/pesanan' }, { label: order.number }]} />

      <section className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 lg:pb-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,28rem)_minmax(0,26rem)] lg:items-start lg:justify-center lg:gap-14">
          <ReceiptCard order={order} />

          <div className="mx-auto w-full max-w-md space-y-5 lg:sticky lg:top-28">
            <ReceiptActions order={order} />
            <button type="button" onClick={() => reorder(order)} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-gold bg-gold/15 px-6 text-sm font-semibold text-navy transition-colors duration-150 hover:bg-gold/30">
              <RotateCcwIcon className="h-4 w-4" aria-hidden="true" /> Beli lagi pesanan ini
            </button>
            <NextSteps />
            <div className="no-print text-center">
              {confirming ?
              <div className="flex items-center justify-center gap-3 text-sm">
                  <span className="text-muted">Hapus resi ini?</span>
                  <button type="button" onClick={remove} className="font-semibold text-red-600 hover:underline">Ya, hapus</button>
                  <button type="button" onClick={() => setConfirming(false)} className="font-semibold text-navy hover:underline">Batal</button>
                </div> :

              <button type="button" onClick={() => setConfirming(true)} className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-150 hover:text-red-600">
                  <Trash2Icon className="h-4 w-4" aria-hidden="true" /> Hapus dari riwayat
                </button>
              }
            </div>
          </div>
        </div>
      </section>
    </>);

}
