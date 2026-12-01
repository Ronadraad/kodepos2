import React, { useEffect, useMemo, useRef, useState } from 'react';

type Option = { id: string; name: string; hint?: string };
const normalize = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase();

/** Kolom lokasi: bisa diketik untuk mencari, dipilih dari daftar, atau diisi manual. */
export function LocationSelect({ id, value, onChange, options, placeholder = 'Ketik untuk mencari atau isi manual', disabled = false, loading = false, sanitize, inputMode, maxLength, emptyMessage, invalid = false, onBlur }: {
  id: string; value: string; onChange: (value: string) => void; options: Option[]; placeholder?: string; disabled?: boolean; loading?: boolean;
  /** Bersihkan teks yang diketik (mis. hanya angka). */
  sanitize?: (v: string) => string; inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode']; maxLength?: number;
  /** Pesan bila daftar kosong dan tidak sedang memuat. */
  emptyMessage?: string; invalid?: boolean; onBlur?: () => void;
}) {
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setQuery(value); }, [value]);

  // Tutup hanya saat pengguna menyentuh area di luar kolom ini (tanpa timer, jadi tidak ada balapan dengan klik).
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!wrapRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  const filtered = useMemo(() => {
    // Setelah memilih, query sama persis dengan nilai terpilih: tampilkan semua pilihan, bukan satu saja.
    const justPicked = !!value && query === value && options.some((o) => o.name === value);
    const q = justPicked ? '' : normalize(query.trim());
    return (q ? options.filter((o) => normalize(o.name).includes(q)) : options).slice(0, 100);
  }, [options, query, value]);

  const show = () => { if (!disabled) setOpen(true); };
  const choose = (name: string) => { onChange(name); setQuery(name); setOpen(false); setActive(-1); };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') { setOpen(false); return; }
    if (e.key === 'Tab') { setOpen(false); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); show(); setActive((a) => Math.min(a + 1, filtered.length - 1)); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); return; }
    if (e.key === 'Enter' && open) {
      const pick = filtered[active] ?? (filtered.length === 1 ? filtered[0] : undefined);
      if (pick) { e.preventDefault(); choose(pick.name); }
    }
  };

  const status = loading && filtered.length === 0 ? 'Memuat daftar…' :
    options.length === 0 ? (emptyMessage ?? 'Daftar belum tersedia, silakan ketik manual') :
    filtered.length === 0 ? 'Tidak ada yang cocok, lanjutkan ketik manual' : '';

  return <div className="relative" ref={wrapRef}>
    <input id={id} role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls={`${id}-options`}
      aria-activedescendant={active >= 0 && filtered[active] ? `${id}-opt-${filtered[active].id}` : undefined}
      autoComplete="off" value={query} disabled={disabled}
      placeholder={loading && options.length === 0 ? 'Memuat daftar…' : placeholder}
      onFocus={show} onClick={show}
      onChange={(e) => { const v = sanitize ? sanitize(e.target.value) : e.target.value; setQuery(v); onChange(v); setActive(-1); show(); }}
      onBlur={onBlur} inputMode={inputMode} maxLength={maxLength} aria-invalid={invalid}
      onKeyDown={onKeyDown}
      className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-navy/15 disabled:opacity-60 ${invalid ? 'border-red-500' : 'border-line'}`} />
    {open && !disabled && <ul id={`${id}-options`} role="listbox" data-lenis-prevent className="absolute left-0 right-0 z-30 mt-1 max-h-56 overflow-y-auto rounded-xl border border-line bg-white py-1 shadow-lg">
      {status && <li role="presentation" className="px-4 py-2 text-sm text-muted">{status}</li>}
      {filtered.map((o, i) => <li key={o.id} id={`${id}-opt-${o.id}`} role="option" aria-selected={value === o.name}
        onMouseDown={(e) => e.preventDefault()} onClick={() => choose(o.name)} onMouseEnter={() => setActive(i)}
        className={`cursor-pointer px-4 py-2 text-sm text-ink hover:bg-sand ${i === active ? 'bg-sand' : ''}`}>{o.name}{o.hint && <span className="ml-2 text-xs text-muted">{o.hint}</span>}</li>)}
    </ul>}
  </div>;
}

export type { Option as LocationOption };
