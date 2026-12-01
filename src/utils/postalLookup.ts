import { provinceGroup } from '../data/indonesia';

/**
 * Pencarian kode pos per wilayah memakai API publik sooluh/kodepos (data Pos Indonesia per kelurahan).
 * Untuk produksi, sebaiknya deploy sendiri lalu isi VITE_KODEPOS_API di file .env.
 */
const custom = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_KODEPOS_API;
/** Server sendiri dipakai sendirian; bila tidak diisi, dua server publik dicoba bergantian. */
const HOSTS: string[] = (custom ? [custom] : ['https://kodepos.vercel.app', 'https://kodepos.onrender.com']).map((h) => h.replace(/\/$/, ''));

interface Row { code: number | string; village: string; district: string; regency: string; province: string }

export interface PostalOption { id: string; name: string; hint?: string }
export interface PostalLookup {
  options: PostalOption[];
  /** Kode pos yang dianggap benar untuk wilayah terpilih. */
  allowed: string[];
  level: 'village' | 'district' | 'regency';
  /** Nama wilayah untuk pesan, mis. "Kelurahan Kejuron, Kec. Taman". */
  label: string;
}

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().replace(/\(.*?\)/g, '').replace(/\s+/g, ' ').trim();
const bare = (s: string) => norm(s).replace(/^(kecamatan|kec\.?|kelurahan|kel\.?|desa)\s+/, '').replace(/^(kota administrasi|kota adm\.?|kabupaten|kab\.?|kota)\s+/, '').trim();
const typeOf = (s: string) => /^kota\b/.test(norm(s)) ? 'kota' : /^(kabupaten|kab)\b/.test(norm(s)) ? 'kab' : '';

const cache = new Map<string, Promise<Row[]>>();
function search(q: string): Promise<Row[]> {
  const key = q.toLocaleLowerCase();
  let p = cache.get(key);
  if (!p) {
    const tryHost = (i: number): Promise<Row[]> =>
      fetch(`${HOSTS[i]}/search/?q=${encodeURIComponent(q)}`)
        .then((r) => { if (!r.ok) throw new Error('kodepos'); return r.json(); })
        .then((j) => (Array.isArray(j?.data) ? (j.data as Row[]) : []))
        .catch((e) => { if (i + 1 < HOSTS.length) return tryHost(i + 1); throw e; });
    p = tryHost(0);
    p.catch(() => cache.delete(key));
    cache.set(key, p);
  }
  return p;
}

const sameProvince = (a: string, b: string) => {
  const ga = provinceGroup(a), gb = provinceGroup(b);
  return ga && gb ? ga.id === gb.id : norm(a) === norm(b);
};
const sameRegency = (api: string, user: string) => {
  if (bare(api) !== bare(user)) return false;
  const ta = typeOf(api), tb = typeOf(user);
  return !ta || !tb || ta === tb;
};

export async function lookupPostal(a: { province: string; city: string; district: string; village: string }): Promise<PostalLookup | null> {
  const queries = [...new Set([a.village, a.district, bare(a.city)].map((q) => q.trim()).filter((q) => q.length >= 3))];
  if (!queries.length || !a.city.trim()) return null;

  const settled = await Promise.allSettled(queries.map(search));
  if (settled.every((s) => s.status === 'rejected')) throw new Error('kodepos');
  const seen = new Set<string>();
  const rows = settled
    .flatMap((s) => (s.status === 'fulfilled' ? s.value : []))
    .filter((r) => { const k = `${r.code}|${r.village}|${r.district}|${r.regency}`; if (seen.has(k)) return false; seen.add(k); return true; })
    .filter((r) => sameProvince(r.province, a.province) && sameRegency(r.regency, a.city));

  const inDistrict = a.district.trim() ? rows.filter((r) => bare(r.district) === bare(a.district)) : [];
  const inVillage = a.village.trim() ? inDistrict.filter((r) => bare(r.village) === bare(a.village)) : [];

  const build = (list: Row[], level: PostalLookup['level'], label: string): PostalLookup => {
    const byCode = new Map<string, Row[]>();
    list.forEach((r) => { const c = String(r.code).padStart(5, '0'); byCode.set(c, [...(byCode.get(c) ?? []), r]); });
    const options = [...byCode.entries()].sort(([x], [y]) => x.localeCompare(y)).map(([code, rs]) => {
      const names = [...new Set(rs.map((r) => (level === 'regency' ? `Kec. ${r.district}` : `Kel. ${r.village}`)))];
      return { id: code, name: code, hint: names.slice(0, 3).join(', ') + (names.length > 3 ? ', …' : '') };
    });
    return { options, allowed: options.map((o) => o.id), level, label };
  };

  if (inVillage.length) return build(inVillage, 'village', `Kelurahan/Desa ${a.village.trim()}, Kec. ${a.district.trim()}`);
  if (inDistrict.length) return build(inDistrict, 'district', `Kecamatan ${a.district.trim()}`);
  if (rows.length) return build(rows, 'regency', a.city.trim());
  return null;
}
