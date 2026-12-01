import { provinceGroup, validateIndonesianPostal } from '../data/indonesia';

/* ───────────── Nama ───────────── */

export function validateName(value: string): string | null {
  const v = value.trim().replace(/\s+/g, ' ');
  if (!v) return 'Nama lengkap wajib diisi.';
  if (!/^[\p{L}][\p{L}\p{M}\s.'’-]*$/u.test(v)) return 'Nama hanya boleh berisi huruf (tanpa angka atau simbol).';
  if ((v.match(/\p{L}/gu) ?? []).length < 3) return 'Isi nama lengkap (min. 3 huruf).';
  if (isJunk(v)) return 'Nama tampak tidak valid, mohon tulis nama asli penerima.';
  return null;
}

/* ───────────── Nomor WhatsApp (hanya Indonesia, +62) ───────────── */

/** Bersihkan pemisah umum (spasi, strip, titik, kurung). Mengembalikan null bila ada karakter lain. */
export function cleanPhoneInput(raw: string): string | null {
  const v = raw.trim();
  if (!/^\+?[\d\s\-().]*$/.test(v)) return null;
  return v.replace(/[\s\-().]/g, '');
}

/** Hapus angka 0 di depan (awalan trunk) dari nomor nasional, mis. 0812… → 812… */
export const stripTrunkZero = (national: string) => national.replace(/^0+/, '');

/** Tempelan berawalan +62 / 62 / 0 diubah menjadi nomor nasional tanpa awalan (812…). Selain itu dikembalikan apa adanya. */
export function toNationalPhone(raw: string): string {
  const cleaned = cleanPhoneInput(raw);
  if (cleaned === null) return raw;
  if (cleaned.startsWith('+62')) return stripTrunkZero(cleaned.slice(3));
  if (/^628/.test(cleaned)) return cleaned.slice(2);
  return cleaned;
}

export interface PhoneResult {
  error: string | null;
  /** Format internasional E.164, mis. +6281234567890 (null bila tidak valid) */
  e164: string | null;
}

export function validatePhone(raw: string): PhoneResult {
  const fail = (error: string): PhoneResult => ({ error, e164: null });

  if (!raw.trim()) return fail('Nomor WhatsApp wajib diisi.');
  const cleaned = cleanPhoneInput(raw);
  if (cleaned === null) return fail('Nomor hanya boleh berisi angka.');
  if (cleaned.startsWith('+') && !cleaned.startsWith('+62')) {
    return fail('Hanya nomor Indonesia (+62) yang bisa dipakai.');
  }

  const national = stripTrunkZero(toNationalPhone(raw));
  if (!national || national.includes('+')) return fail('Nomor WhatsApp tidak valid.');
  if (national.length < 9 || national.length > 12) {
    return fail('Nomor harus 9–12 digit setelah +62 (contoh: 0812 3456 7890).');
  }
  if (/^(\d)\1+$/.test(national) || /^(1234567890|123456789|12345678|987654321)$/.test(national)) {
    return fail('Nomor WhatsApp tampak tidak valid, periksa kembali.');
  }
  // Seluler Indonesia selalu diawali 8 (0812…, 0857…, +62 8xx…)
  if (!national.startsWith('8')) {
    return fail('Nomor seluler Indonesia diawali 08 (contoh: 0812 3456 7890).');
  }
  if (!/^8[1-9]/.test(national)) {
    return fail('Awalan nomor seluler Indonesia tidak dikenali (08xx).');
  }
  return { error: null, e164: `+62${national}` };
}

/* ───────────── Alamat ───────────── */

export interface AddressForm {
  street: string;
  village: string;
  district: string;
  city: string;
  province: string;
  postal: string;
}

export type AddressErrors = Partial<Record<keyof AddressForm, string>>;

/** Teks asal-asalan: satu karakter berulang, tanpa huruf, atau tanpa vokal sama sekali. */
function isJunk(v: string): boolean {
  const compact = v.replace(/[\s.,\-'’]/g, '').toLowerCase();
  if (!compact) return true;
  if (/^(.)\1{2,}$/u.test(compact)) return true;
  if (compact.length >= 4 && !/[aeiouáéíóúàèìòùäëïöüâêîôû]/u.test(compact) && /^\p{Script=Latin}+$/u.test(compact)) return true;
  return false;
}

function validatePlace(label: string, value: string, min = 3): string | null {
  const v = value.trim();
  if (!v) return `${label} wajib diisi.`;
  if (!/\p{L}/u.test(v)) return `${label} harus berisi huruf.`;
  if (/[<>{}[\]\\|^~`@#$%*=_+]/.test(v)) return `${label} mengandung karakter yang tidak valid.`;
  if (v.length < min || isJunk(v)) return `${label} tampak tidak valid, mohon tulis dengan benar.`;
  return null;
}

/** Kode pos harus 5 angka dan sesuai dengan provinsi yang dipilih. */
export const validatePostal = validateIndonesianPostal;

export function validateAddress(f: AddressForm): AddressErrors {
  const e: AddressErrors = {};
  const street = f.street.trim();

  if (!street) {
    e.street = 'Alamat wajib diisi lengkap.';
  } else if (!/\p{L}/u.test(street)) {
    e.street = 'Alamat harus berisi nama jalan/dusun, bukan hanya angka.';
  } else if (street.length < 10 || street.split(/\s+/).length < 2 || isJunk(street)) {
    e.street = 'Tulis alamat lengkap: nama jalan, nomor rumah/gedung, dan RT/RW bila ada.';
  } else if (/[<>{}[\]\\|^~`@$*=_+]/.test(street)) {
    e.street = 'Alamat mengandung karakter yang tidak valid.';
  }

  const village = validatePlace('Kelurahan/Desa', f.village);
  const district = validatePlace('Kecamatan', f.district);
  if (village) e.village = village;
  if (district) e.district = district;
  const city = validatePlace('Kota/Kabupaten', f.city, 2);
  if (city) e.city = city;

  if (!f.province.trim()) e.province = 'Provinsi wajib diisi.';
  else if (!provinceGroup(f.province)) e.province = 'Pilih provinsi dari daftar (wilayah Indonesia).';

  const postal = validateIndonesianPostal(f.postal, f.province);
  if (postal) e.postal = postal;
  return e;
}

/** Susun alamat menjadi satu blok teks rapi untuk pesan WhatsApp. */
export function formatAddress(f: AddressForm): string {
  const clean = (s: string) => s.trim().replace(/\s+/g, ' ');
  const parts = [
  clean(f.street),
  `Kel./Desa ${clean(f.village)}, Kec. ${clean(f.district)}`,
  `${[clean(f.city), clean(f.province)].filter(Boolean).join(', ')} ${clean(f.postal)}`,
  'Indonesia'];

  return parts.filter(Boolean).join('\n');
}
