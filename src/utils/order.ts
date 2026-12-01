import type { Order } from '../types/order';
import { formatRupiah } from './currency';

const TZ = 'Asia/Jakarta';

// Tanpa huruf/angka yang mudah tertukar (0/O, 1/I).
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateOrderNumber(existing: string[] = []): string {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: '2-digit', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '00';
  const stamp = `${get('year')}${get('month')}${get('day')}`;
  for (;;) {
    const bytes = new Uint8Array(4);
    crypto.getRandomValues(bytes);
    const suffix = Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join('');
    const number = `RD-${stamp}-${suffix}`;
    if (!existing.includes(number)) return number;
  }
}

export function formatOrderDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const date = new Intl.DateTimeFormat('id-ID', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  const time = new Intl.DateTimeFormat('id-ID', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
  return `${date}, ${time} WIB`;
}

export function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('id-ID', { timeZone: TZ, day: 'numeric', month: 'short', year: 'numeric' }).format(d);
}

export const orderQty = (o: Order) => o.items.reduce((s, i) => s + i.qty, 0);

/** Pesan WhatsApp untuk admin (dipakai saat checkout dan saat kirim ulang dari resi). */
export function buildOrderMessage(o: Order): string {
  const lines = o.items.map((i) => `• ${i.name} (${i.color}) × ${i.qty} = ${formatRupiah(i.qty * i.price)}`);
  return [
    'Halo Rona Draad, saya ingin memesan:',
    `No. Pesanan: ${o.number}`,
    '',
    ...lines,
    '',
    `Subtotal: ${formatRupiah(o.subtotal)}`,
    `Pembayaran: ${o.payment.label}`,
    '',
    `Nama: ${o.customer.name}`,
    `No. WA: ${o.customer.phone}`,
    `Alamat:\n${o.address}`,
    o.note ? `Catatan: ${o.note}` : ''
  ]
    .filter((l, idx, arr) => !(l === '' && arr[idx - 1] === ''))
    .join('\n');
}
