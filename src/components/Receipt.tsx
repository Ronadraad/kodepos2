import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  CheckIcon,
  CopyIcon,
  CreditCardIcon,
  HeartIcon,
  MapPinIcon,
  PackageCheckIcon,
  PrinterIcon,
  SendIcon,
  StickyNoteIcon,
  UserRoundIcon,
  BadgeCheckIcon } from
'lucide-react';
import type { Order } from '../types/order';
import { site } from '../data/site';
import { formatRupiah } from '../utils/currency';
import { swatchBackground } from '../utils/colors';
import { buildOrderMessage, formatOrderDate, orderQty } from '../utils/order';
import { openWhatsApp } from '../utils/whatsapp';
import { Logo } from './Logo';
import { WhatsAppIcon } from './SocialIcons';

const ease = [0.23, 1, 0.32, 1] as const;

/** Barcode dekoratif yang dibuat dari nomor resi (tampilan saja, bukan untuk dipindai). */
function Barcode({ value }: {value: string;}) {
  const widths: number[] = [1, 1, 3, 1];
  for (const ch of value) {
    const c = ch.charCodeAt(0);
    widths.push(1 + c % 3, 1 + (c >> 2) % 2, 1 + (c >> 1) % 3, 1 + (c >> 3) % 2);
  }
  widths.push(1, 3, 1, 1);
  const bars: {x: number;w: number;}[] = [];
  let x = 0;
  widths.forEach((w, i) => {
    if (i % 2 === 0) bars.push({ x, w });
    x += w;
  });
  return (
    <svg viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" className="h-10 w-52 text-navy" aria-hidden="true">
      {bars.map((b) => <rect key={b.x} x={b.x} y={0} width={b.w} height={40} fill="currentColor" />)}
    </svg>);

}

function InfoRow({ icon: Icon, label, children }: {icon: React.ElementType;label: string;children: React.ReactNode;}) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand text-gold-dark">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{label}</p>
        <div className="mt-0.5 text-sm text-ink">{children}</div>
      </div>
    </div>);

}

export function StatusBadge({ className = '' }: {className?: string;}) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${className}`}>
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
      </span>
      Menunggu konfirmasi
    </span>);

}

/** Kartu resi: kepala navy bermotif rajut, sobekan kertas, rincian, dan barcode. */
export function ReceiptCard({ order, print = false }: {order: Order;print?: boolean;}) {
  const card =
  <article aria-label={`Resi pesanan ${order.number}`}>
        {/* Kepala */}
        <header className="receipt-top relative overflow-hidden rounded-t-[1.75rem] bg-panel bg-knit-light px-6 pb-9 pt-6 text-paper">
          <div className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-gold/25 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-gold-light/10 blur-3xl" aria-hidden="true" />
          <div className="relative flex items-start justify-between gap-3">
            <span className="inline-block rounded-xl bg-paper px-2 py-0.5">
              <Logo adaptive={false} className="h-10 w-[74px]" />
            </span>
            <StatusBadge className="border border-gold/40 bg-navy-dark/40 text-gold-light" />
          </div>
          <p className="relative mt-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">Resi pemesanan</p>
          <h2 className="relative mt-1 break-all font-display text-[1.7rem] leading-tight tracking-wide sm:text-3xl">{order.number}</h2>
          <p className="relative mt-1.5 text-sm text-paper/75">{formatOrderDate(order.createdAt)}</p>
        </header>

        {/* Badan */}
        <div className="receipt-bottom relative rounded-b-[1.75rem] bg-white px-6 pb-7 pt-9">
          <div className="pointer-events-none absolute inset-x-5 top-0 border-t-2 border-dashed border-line" aria-hidden="true" />

          <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Rincian pesanan · {orderQty(order)} barang
          </h3>
          <ul className="mt-3 divide-y divide-line/70">
            {order.items.map((i) =>
            <li key={`${i.productId}__${i.color}`} className="flex gap-3 py-3 first:pt-1">
                <img data-keep src={i.image} alt="" className="h-14 w-14 shrink-0 rounded-xl border border-line object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-snug text-navy">{i.name}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                    <span className="inline-block h-3 w-3 shrink-0 rounded-full ring-1 ring-line" style={{ background: swatchBackground(i.color) }} aria-hidden="true" />
                    {i.color}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{i.qty} × {formatRupiah(i.price)}</p>
                </div>
                <p className="shrink-0 text-sm font-semibold text-navy">{formatRupiah(i.qty * i.price)}</p>
              </li>
            )}
          </ul>

          <div className="mt-2 space-y-2 rounded-2xl bg-sand p-4 text-sm">
            <div className="flex justify-between"><span className="text-muted">Subtotal</span><span className="font-medium text-ink">{formatRupiah(order.subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-muted">Ongkos kirim</span><span className="text-muted">Dikonfirmasi admin</span></div>
            <div className="flex items-end justify-between border-t border-dashed border-line pt-3">
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Total belanja</span>
                <span className="block text-[11px] text-muted">belum termasuk ongkir</span>
              </span>
              <span className="font-display text-3xl leading-none text-navy">{formatRupiah(order.subtotal)}</span>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <InfoRow icon={UserRoundIcon} label="Penerima">
              <p className="font-medium">{order.customer.name}</p>
              <p className="text-muted">{order.customer.phone}</p>
            </InfoRow>
            <InfoRow icon={MapPinIcon} label="Alamat pengiriman">
              <p className="whitespace-pre-line leading-relaxed">{order.address}</p>
            </InfoRow>
            <InfoRow icon={CreditCardIcon} label="Metode pembayaran">
              <p className="font-medium">{order.payment.label}</p>
            </InfoRow>
            {order.note &&
            <InfoRow icon={StickyNoteIcon} label="Catatan">
                <p className="break-words">{order.note}</p>
              </InfoRow>
            }
          </div>

          {/* Penutup */}
          <div className="mt-8 flex flex-col items-center border-t-2 border-dashed border-line pt-6 text-center">
            <Barcode value={order.number} />
            <p className="mt-2 font-mono text-[11px] tracking-[0.22em] text-muted">{order.number}</p>
            <p className="mt-5 flex items-center gap-1.5 font-display text-lg italic text-navy">
              Terima kasih <HeartIcon className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
            </p>
            <p className="mt-1 max-w-[16rem] text-xs leading-relaxed text-muted">
              Setiap simpul dirajut dengan sepenuh hati. Simpan resi ini sebagai bukti pemesananmu.
            </p>
            <p className="mt-3 text-[11px] text-muted">{site.name} · {site.phoneDisplay} · Madiun, Jawa Timur</p>
          </div>
        </div>
      </article>;

  if (print) return <div className="mx-auto w-full max-w-md">{card}</div>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease }}
      className="mx-auto w-full max-w-md drop-shadow-[0_22px_32px_rgba(19,48,95,0.18)]">
      {card}
    </motion.div>);

}

const btnPrimary =
'inline-flex h-12 items-center justify-center gap-2 rounded-full bg-navy px-6 text-sm font-semibold text-cream transition-colors duration-150 hover:bg-navy-light';
const btnSecondary =
'inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold text-navy transition-colors duration-150 hover:border-gold';

/** Tombol aksi resi + versi cetak (portal) agar hasil cetak/PDF hanya berisi resi. */
export function ReceiptActions({ order, className = '' }: {order: Order;className?: string;}) {
  const [copied, setCopied] = useState(false);

  const print = () => {
    const prevTitle = document.title;
    document.title = `Resi ${order.number}`; // menjadi nama file default saat simpan PDF
    window.addEventListener('afterprint', () => {document.title = prevTitle;}, { once: true });
    window.print();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(order.number);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Tidak bisa menyalin otomatis. Salin nomor resi secara manual.');
    }
  };

  return (
    <>
      <div className={`no-print grid gap-3 sm:grid-cols-2 ${className}`}>
        <button type="button" onClick={print} className={btnPrimary}>
          <PrinterIcon className="h-4 w-4" aria-hidden="true" /> Cetak / Simpan PDF
        </button>
        <button type="button" onClick={() => openWhatsApp(buildOrderMessage(order))} className={btnSecondary}>
          <WhatsAppIcon className="h-4 w-4" /> Kirim ke WhatsApp
        </button>
        <button type="button" onClick={copy} className={`${btnSecondary} sm:col-span-2`}>
          {copied ?
          <><CheckIcon className="h-4 w-4 text-gold-dark" aria-hidden="true" /> Nomor tersalin</> :
          <><CopyIcon className="h-4 w-4" aria-hidden="true" /> Salin nomor resi</>}
        </button>
      </div>
      {createPortal(
        <div className="print-only theme-light" aria-hidden="true">
          <ReceiptCard order={order} print />
        </div>,
        document.body
      )}
    </>);

}

/** Panduan langkah setelah memesan. */
export function NextSteps({ className = '' }: {className?: string;}) {
  const steps = [
  { icon: SendIcon, title: 'Kirim pesan WhatsApp', text: 'Pesan berisi nomor resi sudah disiapkan. Tekan kirim agar pesanan masuk ke admin.' },
  { icon: BadgeCheckIcon, title: 'Admin mengonfirmasi', text: 'Kami cek ketersediaan, ongkir, dan cara pembayaran lewat WhatsApp.' },
  { icon: PackageCheckIcon, title: 'Pesanan diproses & dikirim', text: 'Karya dikemas rapi lalu dikirim. Tunjukkan nomor resi bila perlu bertanya.' }];

  return (
    <section aria-label="Langkah selanjutnya" className={`no-print rounded-3xl border border-line bg-white p-5 sm:p-6 ${className}`}>
      <h3 className="font-display text-xl text-navy">Langkah selanjutnya</h3>
      <ol className="mt-4 space-y-4">
        {steps.map((s, i) =>
        <li key={s.title} className="flex gap-3.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold/20 text-gold-dark">
              <s.icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-navy"><span className="text-gold-dark">{i + 1}.</span> {s.title}</p>
              <p className="mt-0.5 text-sm text-muted">{s.text}</p>
            </div>
          </li>
        )}
      </ol>
    </section>);

}
