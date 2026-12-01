import { imageForColor } from '../utils/colors';
import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2Icon, ReceiptTextIcon, XIcon } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useOrders } from '../contexts/OrderContext';
import type { Order } from '../types/order';
import { buildOrderMessage, generateOrderNumber } from '../utils/order';
import { NextSteps, ReceiptActions, ReceiptCard } from './Receipt';
import { paymentMethods } from '../data/site';
import { formatRupiah } from '../utils/currency';
import { openWhatsApp } from '../utils/whatsapp';
import { fallbackProvinces } from '../data/indonesia';
import { lookupPostal, PostalLookup } from '../utils/postalLookup';
import { PhoneField } from './PhoneField';
import { LocationSelect, LocationOption } from './LocationSelect';
import {
  AddressForm,
  formatAddress,
  validateAddress,
  validateName,
  validatePhone,
  validatePostal } from
'../utils/validation';

interface FormState extends AddressForm {
  name: string;
  phone: string;
  payment: string;
  note: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  name: '',
  phone: '',
  street: '',
  village: '',
  district: '',
  city: '',
  province: '',
  postal: '',
  payment: 'transfer',
  note: ''
};
const ease = [0.23, 1, 0.32, 1] as const;
const inputCls =
'mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-navy/15';
const fieldOrder: (keyof FormState)[] = ['name', 'phone', 'street', 'village', 'district', 'city', 'province', 'postal'];

function validateAll(f: FormState): {errors: Errors;e164: string | null;} {
  const errors: Errors = {};
  const nameErr = validateName(f.name);
  if (nameErr) errors.name = nameErr;
  const phone = validatePhone(f.phone);
  if (phone.error) errors.phone = phone.error;
  Object.assign(errors, validateAddress(f));
  return { errors, e164: phone.e164 };
}

const Req = () => <span className="text-red-600" aria-hidden="true"> *</span>;

export function CheckoutModal() {
  const { items, subtotal, isCheckoutOpen, closeCheckout, clearCart } = useCart();
  const { orders, addOrder } = useOrders();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState<Order | null>(null);
  const [locationOptions, setLocationOptions] = useState<{ provinces: LocationOption[]; cities: LocationOption[]; districts: LocationOption[]; villages: LocationOption[] }>({ provinces: fallbackProvinces, cities: [], districts: [], villages: [] });
  const [locationLoading, setLocationLoading] = useState(false);
  const [postalInfo, setPostalInfo] = useState<PostalLookup | null>(null);
  const [postalLoading, setPostalLoading] = useState(false);
  const [postalState, setPostalState] = useState<'idle' | 'ok' | 'notfound' | 'error'>('idle');
  const [postalRetry, setPostalRetry] = useState(0);

  // Kode pos harus 5 angka, cocok dengan provinsi, dan termasuk kode pos wilayah yang dipilih (bila datanya ada).
  const postalProblem = (postal: string, province: string): string | null => {
    const base = validatePostal(postal, province);
    if (base) return base;
    // Tanpa data wilayah, kode pos tidak bisa dipastikan benar, jadi tidak boleh lanjut.
    if (!postalInfo || postalInfo.level === 'regency') {
      if (postalLoading) return 'Kode pos sedang diverifikasi, tunggu sebentar.';
      if (postalState === 'error') return 'Kode pos belum bisa diverifikasi karena server data kode pos tidak terjangkau. Periksa koneksi lalu tekan "Coba lagi".';
      if (!form.city.trim() || !form.district.trim() || !form.village.trim()) return 'Lengkapi kota/kabupaten, kecamatan, dan kelurahan/desa dulu, lalu pilih kode pos dari daftar.';
      return 'Kode pos untuk wilayah ini tidak ditemukan. Periksa penulisan kecamatan dan kelurahan/desa, lalu pilih kode pos dari daftar.';
    }
    if (!postalInfo.allowed.includes(postal)) {
      const list = postalInfo.allowed.slice(0, 6).join(', ') + (postalInfo.allowed.length > 6 ? ', …' : '');
      return `Kode pos ${postal} tidak sesuai dengan ${postalInfo.label}. Pilih salah satu: ${list}.`;
    }
    return null;
  };
  const validateForm = (f: FormState) => {
    const r = validateAll(f);
    const pe = postalProblem(f.postal, f.province);
    if (pe) r.errors.postal = pe; else delete r.errors.postal;
    return r;
  };
  const norm = (v: string) => v.trim().toLocaleLowerCase();
  const selected = (items: LocationOption[], name: string) => items.find(x => norm(x.name) === norm(name))?.id;
  const clearLevel = (level: 'cities' | 'districts' | 'villages') => setLocationOptions(v => v[level].length ? { ...v, [level]: [] } : v);

  // Indonesia: data wilayah bertingkat (provinsi > kab/kota > kecamatan > kelurahan/desa).
  useEffect(() => {
    if (!isCheckoutOpen) return;
    let alive = true;
    setLocationLoading(true);
    fetch('https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json')
      .then(r => { if (!r.ok) throw new Error('Gagal memuat provinsi'); return r.json(); })
      .then((rows: Array<{ id: string; name: string }>) => { if (alive) setLocationOptions(v => ({ ...v, provinces: rows.map(x => ({ id: x.id, name: x.name })) })); })
      .catch(() => { if (alive) setLocationOptions(v => ({ ...v, provinces: fallbackProvinces })); })
      .finally(() => { if (alive) setLocationLoading(false); });
    return () => { alive = false; };
  }, [isCheckoutOpen]);

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const id = selected(locationOptions.provinces, form.province); if (!id) { clearLevel('cities'); return; }
    let alive = true; setLocationLoading(true); clearLevel('cities');
    fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${id}.json`).then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then((rows: Array<{ id: string; name: string }>) => { if (alive) setLocationOptions(v => ({ ...v, cities: rows.map(x => ({ id: x.id, name: x.name })) })); })
      .catch(() => { if (alive) setLocationOptions(v => ({ ...v, cities: [] })); })
      .finally(() => { if (alive) setLocationLoading(false); });
    return () => { alive = false; };
  }, [isCheckoutOpen, form.province, locationOptions.provinces]);

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const id = selected(locationOptions.cities, form.city); if (!id) { clearLevel('districts'); return; }
    let alive = true; setLocationLoading(true); clearLevel('districts');
    fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/districts/${id}.json`).then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then((rows: Array<{ id: string; name: string }>) => { if (alive) setLocationOptions(v => ({ ...v, districts: rows.map(x => ({ id: x.id, name: x.name })) })); })
      .catch(() => { if (alive) setLocationOptions(v => ({ ...v, districts: [] })); })
      .finally(() => { if (alive) setLocationLoading(false); });
    return () => { alive = false; };
  }, [isCheckoutOpen, form.city, locationOptions.cities]);

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const id = selected(locationOptions.districts, form.district); if (!id) { clearLevel('villages'); return; }
    let alive = true; setLocationLoading(true); clearLevel('villages');
    fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/villages/${id}.json`).then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then((rows: Array<{ id: string; name: string }>) => { if (alive) setLocationOptions(v => ({ ...v, villages: rows.map(x => ({ id: x.id, name: x.name })) })); })
      .catch(() => { if (alive) setLocationOptions(v => ({ ...v, villages: [] })); })
      .finally(() => { if (alive) setLocationLoading(false); });
    return () => { alive = false; };
  }, [isCheckoutOpen, form.district, locationOptions.districts]);

  // Kode pos mengikuti wilayah yang dipilih (kelurahan > kecamatan > kota).
  useEffect(() => {
    if (!isCheckoutOpen || form.city.trim().length < 3 || !form.province.trim()) { setPostalInfo(null); setPostalState('idle'); setPostalLoading(false); return; }
    let alive = true;
    setPostalLoading(true);
    const t = window.setTimeout(() => {
      lookupPostal({ province: form.province, city: form.city, district: form.district, village: form.village })
        .then((r) => { if (alive) { setPostalInfo(r); setPostalState(r ? 'ok' : 'notfound'); } })
        .catch(() => { if (alive) { setPostalInfo(null); setPostalState('error'); } })
        .finally(() => { if (alive) setPostalLoading(false); });
    }, 400);
    return () => { alive = false; window.clearTimeout(t); };
  }, [isCheckoutOpen, form.province, form.city, form.district, form.village, postalRetry]);

  // Data baru tiba: isi otomatis bila hanya ada satu kode pos untuk kelurahan itu, dan cek ulang isian yang ada.
  useEffect(() => {
    if (postalInfo?.level === 'village' && postalInfo.options.length === 1 && !form.postal) {
      setForm((f) => (f.postal ? f : { ...f, postal: postalInfo.options[0].id }));
      setErrors((er) => ({ ...er, postal: undefined }));
    } else if (form.postal.length === 5 && !postalLoading) {
      setErrors((er) => ({ ...er, postal: postalProblem(form.postal, form.province) ?? undefined }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postalInfo, postalState, postalLoading]);

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && handleClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const handleClose = () => {
    closeCheckout();
    if (done) {
      setDone(null);
      setForm(initial);
    }
  };

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  // Validasi saat kolom ditinggalkan, supaya kesalahan terlihat sebelum menekan tombol pesan.
  const check = (key: keyof FormState) => () => {
    const { errors: all } = validateForm(form);
    if (!form[key] && key !== 'postal') return; // belum disentuh: jangan tampilkan error dulu
    setErrors((er) => ({ ...er, [key]: all[key] }));
  };

  const setPhone = (v: string) => {
    setForm((f) => ({ ...f, phone: v }));
    setErrors((er) => ({ ...er, phone: undefined }));
  };

  // Provinsi berubah: kode pos yang sudah diisi dicek ulang terhadap provinsi baru.
  const setProvince = (v: string) => {
    setForm((f) => ({ ...f, province: v, city: '', district: '', village: '', postal: '' }));
    setErrors((er) => ({ ...er, province: undefined, postal: undefined }));
  };

  const setPostal = (digits: string) => {
    setForm((f) => ({ ...f, postal: digits }));
    // Setelah 5 angka lengkap, langsung beri tahu bila tidak sesuai wilayah.
    setErrors((er) => ({ ...er, postal: digits.length === 5 ? postalProblem(digits, form.province) ?? undefined : undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const { errors: next, e164 } = validateForm(form);
    setErrors(next);
    const firstInvalid = fieldOrder.find((k) => next[k]);
    if (firstInvalid || !e164) {
      if (firstInvalid) document.getElementById(`co-${firstInvalid}`)?.focus();
      return;
    }

    const method = paymentMethods.find((m) => m.id === form.payment)?.label ?? '';
    if (!paymentMethods.some((m) => m.id === form.payment)) return;
    const order: Order = {
      number: generateOrderNumber(orders.map((o) => o.number)),
      createdAt: new Date().toISOString(),
      items: items.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        color: i.color,
        qty: i.qty,
        price: i.product.price,
        image: imageForColor(i.product, i.color)
      })),
      subtotal,
      customer: { name: form.name.trim().replace(/\s+/g, ' '), phone: e164 },
      address: formatAddress(form),
      payment: { id: form.payment, label: method },
      note: form.note.trim() || undefined,
      status: 'menunggu'
    };
    addOrder(order);
    openWhatsApp(buildOrderMessage(order));
    setDone(order);
    clearCart();
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen &&
      <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
          <motion.div className="absolute inset-0 bg-navy-dark/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={handleClose} />
          <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-title"
          data-lenis-prevent className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-cream sm:rounded-3xl"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.98 }}
          transition={{ duration: 0.26, ease }}>
          
            <button type="button" onClick={handleClose} aria-label="Tutup" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full text-navy hover:bg-sand">
              <XIcon className="h-5 w-5" />
            </button>

            {done ?
          <div className="px-5 pb-8 pt-12 sm:px-8">
                <div className="text-center">
                  <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease }}
                className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold/20 ring-8 ring-gold/10">
                    <CheckCircle2Icon className="h-9 w-9 text-gold-dark" />
                  </motion.div>
                  <h2 id="checkout-title" className="mt-4 font-display text-3xl text-navy">Terima kasih, {done.customer.name.split(' ')[0]}!</h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                    Pesananmu sudah tercatat dan resinya ada di bawah. Kirim pesan WhatsApp yang sudah kami siapkan, lalu admin akan mengonfirmasi ongkir dan cara pembayaran.
                  </p>
                </div>

                <div className="mt-8"><ReceiptCard order={done} /></div>
                <ReceiptActions order={done} className="mx-auto mt-6 max-w-md" />
                <NextSteps className="mx-auto mt-6 max-w-md" />

                <div className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
                  <Link to="/pesanan" onClick={handleClose} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-white px-6 text-sm font-semibold text-navy transition-colors duration-150 hover:border-gold">
                    <ReceiptTextIcon className="h-4 w-4" aria-hidden="true" /> Riwayat pesanan
                  </Link>
                  <button type="button" onClick={handleClose} className="h-12 rounded-full bg-navy px-6 text-sm font-semibold text-cream transition-colors duration-150 hover:bg-navy-light">
                    Kembali Belanja
                  </button>
                </div>
              </div> :
          items.length === 0 ?
          <div className="px-8 py-14 text-center">
                <h2 id="checkout-title" className="font-display text-2xl text-navy">Keranjang masih kosong</h2>
                <p className="mt-2 text-sm text-muted">Tambahkan produk terlebih dahulu sebelum checkout.</p>
              </div> :

          <form onSubmit={submit} noValidate className="grid md:grid-cols-[1.2fr_1fr]">
                <div className="p-6 sm:p-8">
                  <h2 id="checkout-title" className="font-display text-3xl text-navy">Checkout</h2>
                  <p className="mt-1 text-sm text-muted">Semua data bertanda <span className="text-red-600">*</span> wajib diisi lengkap dan benar. Pesanan dikonfirmasi via WhatsApp.</p>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="co-name" className="text-sm font-medium text-ink">Nama lengkap penerima<Req /></label>
                      <input id="co-name" value={form.name} onChange={set('name')} onBlur={check('name')} autoComplete="name" aria-required="true" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined} className={`${inputCls} ${errors.name ? 'border-red-500' : 'border-line'}`} />
                      {errors.name && <p id="err-name" className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>
                    <PhoneField id="co-phone" value={form.phone} error={errors.phone} onChange={setPhone} onBlur={check('phone')} />
                    <div>
                      <label htmlFor="co-street" className="text-sm font-medium text-ink">Alamat lengkap<Req /></label>
                      <textarea id="co-street" rows={3} value={form.street} onChange={set('street')} onBlur={check('street')} autoComplete="street-address" placeholder="Nama jalan, nomor rumah/gedung, RT/RW, patokan" aria-required="true" aria-invalid={!!errors.street} aria-describedby={errors.street ? 'err-street' : undefined} className={`${inputCls} resize-none ${errors.street ? 'border-red-500' : 'border-line'}`} />
                      {errors.street && <p id="err-street" className="mt-1 text-xs text-red-600">{errors.street}</p>}
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="co-province" className="text-sm font-medium text-ink">Provinsi<Req /></label>
                        <LocationSelect id="co-province" value={form.province} onChange={setProvince} options={locationOptions.provinces} loading={locationLoading} placeholder="Pilih atau ketik provinsi" />
                        {errors.province && <p id="err-province" className="mt-1 text-xs text-red-600">{errors.province}</p>}
                      </div>
                      <div>
                        <label htmlFor="co-city" className="text-sm font-medium text-ink">Kota/Kabupaten<Req /></label>
                        <LocationSelect id="co-city" value={form.city} onChange={v => { setForm(f => ({ ...f, city: v, district: '', village: '', postal: '' })); setErrors(er => ({ ...er, postal: undefined })); }} options={locationOptions.cities} loading={locationLoading} placeholder="Pilih atau ketik kota" />
                        {errors.city && <p id="err-city" className="mt-1 text-xs text-red-600">{errors.city}</p>}
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="co-district" className="text-sm font-medium text-ink">Kecamatan<Req /></label>
                        <LocationSelect id="co-district" value={form.district} onChange={v => { setForm(f => ({ ...f, district: v, village: '', postal: '' })); setErrors(er => ({ ...er, postal: undefined })); }} options={locationOptions.districts} loading={locationLoading} placeholder="Pilih atau ketik kecamatan" />
                        {errors.district && <p id="err-district" className="mt-1 text-xs text-red-600">{errors.district}</p>}
                      </div>
                      <div>
                        <label htmlFor="co-village" className="text-sm font-medium text-ink">Kelurahan/Desa<Req /></label>
                        <LocationSelect id="co-village" value={form.village} onChange={v => { setForm(f => ({ ...f, village: v, postal: '' })); setErrors(er => ({ ...er, postal: undefined })); }} options={locationOptions.villages} loading={locationLoading} placeholder="Pilih atau ketik kelurahan/desa" />
                        {errors.village && <p id="err-village" className="mt-1 text-xs text-red-600">{errors.village}</p>}
                      </div>
                    </div>
                    <div className="sm:w-1/2">
                      <label htmlFor="co-postal" className="text-sm font-medium text-ink">Kode pos<Req /></label>
                      <LocationSelect id="co-postal" value={form.postal} onChange={setPostal} onBlur={check('postal')} options={postalInfo?.options ?? []} loading={postalLoading} sanitize={(v) => v.replace(/\D/g, '').slice(0, 5)} inputMode="numeric" maxLength={5} invalid={!!errors.postal} placeholder="Pilih atau ketik 5 angka kode pos" emptyMessage={postalState === 'error' ? 'Data kode pos tidak terjangkau, tekan "Coba lagi"' : form.city.trim() ? 'Kode pos wilayah ini tidak ditemukan, periksa kecamatan dan kelurahan' : 'Pilih provinsi, kota/kabupaten, kecamatan, dan kelurahan dulu'} />
                      {errors.postal ? <p id="err-postal" className="mt-1 text-xs text-red-600">{errors.postal}</p> : <p id="hint-postal" className="mt-1 text-xs text-muted">
                          {postalLoading ? 'Memuat kode pos untuk wilayahmu…' : postalState === 'error' ? <>Server data kode pos tidak terjangkau. <button type="button" onClick={() => setPostalRetry((n) => n + 1)} className="font-semibold text-navy underline underline-offset-2">Coba lagi</button></> : postalInfo ? (postalInfo.level === 'village' ? `Pilih kode pos untuk ${postalInfo.label}.` : postalInfo.level === 'district' ? `Kelurahan tidak ada di data kode pos; kode pos dicek sampai ${postalInfo.label}.` : `Pilih kecamatan dan kelurahan dulu, kode pos akan dicek sesuai wilayah.`) : 'Pilih wilayah sampai kelurahan, lalu pilih kode pos dari daftar.'}
                        </p>}
                    </div>
                    <fieldset>
                      <legend className="text-sm font-medium text-ink">Metode pembayaran</legend>
                      <div className="mt-2 space-y-2">
                        {paymentMethods.map((m) =>
                    <label key={m.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors duration-150 ${form.payment === m.id ? 'border-navy bg-white' : 'border-line bg-white/60'}`}>
                            <input type="radio" name="payment" value={m.id} checked={form.payment === m.id} onChange={() => setForm((f) => ({ ...f, payment: m.id }))} className="h-4 w-4 accent-navy" />
                            <span className="text-sm font-medium text-ink">{m.label}</span>
                            <span className="ml-auto text-xs text-muted">{m.note}</span>
                          </label>
                    )}
                      </div>
                    </fieldset>
                    <div>
                      <label htmlFor="co-note" className="text-sm font-medium text-ink">Catatan <span className="font-normal text-muted">(opsional)</span></label>
                      <input id="co-note" value={form.note} onChange={set('note')} placeholder="Contoh: bungkus kado" className={`${inputCls} border-line`} />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col border-t border-line bg-sand p-6 sm:p-8 md:border-l md:border-t-0">
                  <h3 className="font-semibold text-navy">Ringkasan pesanan</h3>
                  <ul className="mt-4 space-y-3">
                    {items.map((i) =>
                <li key={i.key} className="flex items-center gap-3">
                        <img src={imageForColor(i.product, i.color)} alt="" className="h-12 w-12 rounded-lg object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-ink">{i.product.name}</p>
                          <p className="text-xs text-muted">{i.color} · {i.qty}×</p>
                        </div>
                        <p className="text-sm font-semibold text-navy">{formatRupiah(i.qty * i.product.price)}</p>
                      </li>
                )}
                  </ul>
                  <div className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
                    <div className="flex justify-between"><span className="text-muted">Subtotal</span><span className="font-medium">{formatRupiah(subtotal)}</span></div>
                    <div className="flex justify-between"><span className="text-muted">Ongkir</span><span className="text-muted">Dikonfirmasi admin</span></div>
                  </div>
                  <div className="mt-auto pt-6">
                    {Object.values(errors).some(Boolean) &&
                    <p role="alert" className="mb-3 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
                        Pesanan belum bisa dilanjutkan. Periksa {Object.values(errors).filter(Boolean).length} kolom yang bertanda merah.
                      </p>
                    }
                    <button type="submit" className="h-12 w-full rounded-full bg-navy text-sm font-semibold text-cream transition-colors duration-150 hover:bg-navy-light">
                      Pesan via WhatsApp
                    </button>
                    <p className="mt-2 text-center text-xs text-muted">Tidak ada pembayaran yang diproses di sini.</p>
                  </div>
                </div>
              </form>
          }
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}