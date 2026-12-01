const HEX: Record<string, string> = {
  'kuning mustard': '#C9972B',
  'kuning pastel': '#F4E39A',
  'kuning': '#E2B93B',
  'krem': '#F1E6D0',
  'putih gading': '#FBF8EE',
  'biru navy': '#1B2A55',
  'navy': '#1B2A55',
  'terakota': '#C4623C',
  'abu tua': '#4A4C52'
};

/** Kembalikan 1 atau 2 warna (untuk nama dua warna seperti "Krem Navy"). */
export function swatchColors(name: string): string[] {
  const n = name.toLowerCase().trim();
  if (HEX[n]) return [HEX[n]];
  const found: string[] = [];
  let rest = n;
  for (const key of Object.keys(HEX).sort((a, b) => b.length - a.length)) {
    if (rest.includes(key)) {
      found.push(HEX[key]);
      rest = rest.replace(key, ' ');
    }
  }
  return found.length ? found.slice(0, 2) : ['#D8CBB5'];
}

export function swatchBackground(name: string): string {
  const c = swatchColors(name);
  return c.length === 1 ? c[0] : `linear-gradient(135deg, ${c[0]} 50%, ${c[1]} 50%)`;
}

/** Foto produk sesuai warna terpilih (jatuh kembali ke foto utama). */
export function imageForColor(product: { image: string; colorImages?: Record<string, string> }, color?: string): string {
  return (color && product.colorImages?.[color]) || product.image;
}
