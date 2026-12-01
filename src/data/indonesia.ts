/**
 * Data wilayah Indonesia untuk validasi alamat pengiriman.
 * Pengiriman hanya ke seluruh wilayah Indonesia.
 */

const norm = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().replace(/^provinsi\s+/, '').replace(/\s+/g, ' ').trim();

interface Group {
  id: string;
  label: string;
  /** Nama provinsi yang dikenali (sudah dinormalisasi). */
  names: string[];
}

const groups: Group[] = [
  { id: 'aceh', label: 'Aceh', names: ['aceh', 'nanggroe aceh darussalam', 'daerah istimewa aceh'] },
  { id: 'sumut', label: 'Sumatera Utara', names: ['sumatera utara', 'sumatra utara'] },
  { id: 'sumbar', label: 'Sumatera Barat', names: ['sumatera barat', 'sumatra barat'] },
  { id: 'riau', label: 'Riau', names: ['riau'] },
  { id: 'kepri', label: 'Kepulauan Riau', names: ['kepulauan riau', 'kepri'] },
  { id: 'jambi', label: 'Jambi', names: ['jambi'] },
  { id: 'sumsel', label: 'Sumatera Selatan', names: ['sumatera selatan', 'sumatra selatan'] },
  { id: 'babel', label: 'Kepulauan Bangka Belitung', names: ['kepulauan bangka belitung', 'bangka belitung'] },
  { id: 'bengkulu', label: 'Bengkulu', names: ['bengkulu'] },
  { id: 'lampung', label: 'Lampung', names: ['lampung'] },
  { id: 'jakarta', label: 'DKI Jakarta', names: ['dki jakarta', 'jakarta', 'daerah khusus ibukota jakarta', 'daerah khusus jakarta'] },
  { id: 'jabar', label: 'Jawa Barat', names: ['jawa barat'] },
  { id: 'banten', label: 'Banten', names: ['banten'] },
  { id: 'jateng', label: 'Jawa Tengah', names: ['jawa tengah'] },
  { id: 'diy', label: 'DI Yogyakarta', names: ['di yogyakarta', 'daerah istimewa yogyakarta', 'yogyakarta', 'diy'] },
  { id: 'jatim', label: 'Jawa Timur', names: ['jawa timur'] },
  { id: 'bali', label: 'Bali', names: ['bali'] },
  { id: 'ntb', label: 'Nusa Tenggara Barat', names: ['nusa tenggara barat', 'ntb'] },
  { id: 'ntt', label: 'Nusa Tenggara Timur', names: ['nusa tenggara timur', 'ntt'] },
  { id: 'kalbar', label: 'Kalimantan Barat', names: ['kalimantan barat'] },
  { id: 'kalteng', label: 'Kalimantan Tengah', names: ['kalimantan tengah'] },
  { id: 'kalsel', label: 'Kalimantan Selatan', names: ['kalimantan selatan'] },
  { id: 'kaltim', label: 'Kalimantan Timur', names: ['kalimantan timur'] },
  { id: 'kaltara', label: 'Kalimantan Utara', names: ['kalimantan utara'] },
  { id: 'sulut', label: 'Sulawesi Utara', names: ['sulawesi utara'] },
  { id: 'sulteng', label: 'Sulawesi Tengah', names: ['sulawesi tengah'] },
  { id: 'sulsel', label: 'Sulawesi Selatan', names: ['sulawesi selatan'] },
  { id: 'sultra', label: 'Sulawesi Tenggara', names: ['sulawesi tenggara'] },
  { id: 'gorontalo', label: 'Gorontalo', names: ['gorontalo'] },
  { id: 'sulbar', label: 'Sulawesi Barat', names: ['sulawesi barat'] },
  { id: 'maluku', label: 'Maluku', names: ['maluku', 'maluku utara'] },
  { id: 'papua', label: 'Papua', names: ['papua', 'papua barat', 'papua barat daya', 'papua selatan', 'papua tengah', 'papua pegunungan'] }
];

/** Dua digit pertama kode pos → wilayah (provinsi) yang memakainya. Awalan yang tidak tercantum tidak dipakai Pos Indonesia. */
const prefixTable: [from: number, to: number, ids: string[]][] = [
  [10, 14, ['jakarta']], [15, 15, ['banten']], [16, 17, ['jabar']],
  [20, 22, ['sumut']], [23, 24, ['aceh']], [25, 27, ['sumbar']],
  [28, 28, ['riau']], [29, 29, ['riau', 'kepri']], [30, 32, ['sumsel']], [33, 33, ['babel']],
  [34, 35, ['lampung']], [36, 37, ['jambi']], [38, 39, ['bengkulu']],
  [40, 41, ['jabar']], [42, 42, ['banten']], [43, 46, ['jabar']],
  [50, 54, ['jateng']], [55, 55, ['diy']], [56, 59, ['jateng']], [60, 69, ['jatim']],
  [70, 72, ['kalsel']], [73, 74, ['kalteng']], [75, 76, ['kaltim']], [77, 77, ['kaltim', 'kaltara']], [78, 79, ['kalbar']],
  [80, 82, ['bali']], [83, 84, ['ntb']], [85, 87, ['ntt']],
  [90, 90, ['sulsel']], [91, 91, ['sulsel', 'sulbar']], [92, 92, ['sulsel']],
  [93, 93, ['sultra']], [94, 94, ['sulteng']], [95, 95, ['sulut']], [96, 96, ['gorontalo']],
  [97, 97, ['maluku']], [98, 99, ['papua']]
];

const prefixMap = new Map<string, string[]>();
prefixTable.forEach(([from, to, ids]) => {
  for (let n = from; n <= to; n++) prefixMap.set(String(n), ids);
});

export function provinceGroup(name: string): Group | null {
  const n = norm(name);
  return groups.find((g) => g.names.includes(n)) ?? null;
}

/** "60–69" atau "73–74" untuk pesan kesalahan. */
function prefixRange(groupId: string): string {
  const nums = [...prefixMap.entries()].filter(([, ids]) => ids.includes(groupId)).map(([p]) => Number(p)).sort((a, b) => a - b);
  if (!nums.length) return '';
  const parts: string[] = [];
  let start = nums[0], prev = nums[0];
  for (const n of nums.slice(1).concat(-1)) {
    if (n !== prev + 1) {
      parts.push(start === prev ? `${start}` : `${start}–${prev}`);
      start = n;
    }
    prev = n;
  }
  return parts.join(' atau ');
}

/** Hasil: null bila valid, selain itu pesan kesalahan. */
export function validateIndonesianPostal(postal: string, province: string): string | null {
  const v = postal.trim();
  if (!v) return 'Kode pos wajib diisi.';
  if (!/^\d{5}$/.test(v)) return 'Kode pos Indonesia terdiri dari 5 angka (contoh: 63132).';
  if (/^(\d)\1{4}$/.test(v) || v === '12345' || v === '54321') return 'Kode pos tampak tidak valid, periksa kembali.';
  const ids = prefixMap.get(v.slice(0, 2));
  if (!ids) return 'Kode pos tidak dikenali. Kode pos Indonesia diawali 10 sampai 99.';
  const g = provinceGroup(province);
  if (g && !ids.includes(g.id)) {
    return `Kode pos ${v} bukan untuk wilayah ${g.label}. Kode pos ${g.label} diawali ${prefixRange(g.id)}.`;
  }
  return null;
}

/** Cadangan bila daftar provinsi dari server gagal dimuat. */
export const fallbackProvinces: { id: string; name: string }[] = [
  ['11', 'ACEH'], ['12', 'SUMATERA UTARA'], ['13', 'SUMATERA BARAT'], ['14', 'RIAU'], ['15', 'JAMBI'], ['16', 'SUMATERA SELATAN'],
  ['17', 'BENGKULU'], ['18', 'LAMPUNG'], ['19', 'KEPULAUAN BANGKA BELITUNG'], ['21', 'KEPULAUAN RIAU'], ['31', 'DKI JAKARTA'],
  ['32', 'JAWA BARAT'], ['33', 'JAWA TENGAH'], ['34', 'DI YOGYAKARTA'], ['35', 'JAWA TIMUR'], ['36', 'BANTEN'], ['51', 'BALI'],
  ['52', 'NUSA TENGGARA BARAT'], ['53', 'NUSA TENGGARA TIMUR'], ['61', 'KALIMANTAN BARAT'], ['62', 'KALIMANTAN TENGAH'],
  ['63', 'KALIMANTAN SELATAN'], ['64', 'KALIMANTAN TIMUR'], ['65', 'KALIMANTAN UTARA'], ['71', 'SULAWESI UTARA'],
  ['72', 'SULAWESI TENGAH'], ['73', 'SULAWESI SELATAN'], ['74', 'SULAWESI TENGGARA'], ['75', 'GORONTALO'], ['76', 'SULAWESI BARAT'],
  ['81', 'MALUKU'], ['82', 'MALUKU UTARA'], ['91', 'PAPUA BARAT'], ['94', 'PAPUA']
].map(([id, name]) => ({ id, name }));
