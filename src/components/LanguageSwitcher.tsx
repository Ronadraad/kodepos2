import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckIcon, GlobeIcon, SearchIcon } from 'lucide-react';
import { toast } from 'sonner';
import { languages, SOURCE_LANGUAGE } from '../data/languages';
import { applyLanguage, getSavedLanguage, loadTranslator } from '../lib/googleTranslate';

export function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string>(getSavedLanguage);
  const [query, setQuery] = useState('');
  const [busy, setBusy] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // Bahasa tersimpan → muat penerjemah agar halaman langsung diterjemahkan
  useEffect(() => {
    if (current !== SOURCE_LANGUAGE) void loadTranslator();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Tutup saat klik di luar / tekan Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    // Siapkan skrip lebih awal supaya pergantian bahasa terasa instan
    void loadTranslator();
    const t = window.setTimeout(() => searchRef.current?.focus(), 50);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return languages;
    return languages.filter((l) => l.native.toLowerCase().includes(q) || l.en.toLowerCase().includes(q) || l.code.toLowerCase() === q);
  }, [query]);

  const choose = async (code: string) => {
    if (busy) return;
    setBusy(true);
    const ok = await applyLanguage(code);
    setBusy(false);
    if (ok) {
      setCurrent(code);
      setOpen(false);
      setQuery('');
    } else {
      toast.error('Terjemahan belum bisa dimuat. Periksa koneksi internet lalu coba lagi.');
    }
  };

  const currentLabel = (languages.find((l) => l.code === current)?.code ?? current).split('-')[0].toUpperCase();

  return (
    <div ref={rootRef} className="relative" translate="no">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Pilih bahasa"
        title="Pilih bahasa"
        className="flex h-10 items-center gap-1 rounded-full px-2.5 text-navy transition-colors duration-150 hover:bg-sand sm:h-11 sm:px-3">
        
        <GlobeIcon className="h-5 w-5" />
        <span className="hidden text-xs font-semibold sm:inline">{currentLabel}</span>
      </button>

      <AnimatePresence>
        {open &&
        <motion.div
          role="dialog"
          aria-label="Pilih bahasa"
          initial={{ opacity: 0, y: -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-x-4 top-[4.25rem] z-50 overflow-hidden rounded-2xl border border-line bg-cream shadow-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-80">
          
            <div className="border-b border-line p-3">
              <div className="relative">
                <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari bahasa…"
                aria-label="Cari bahasa"
                className="h-10 w-full rounded-full border border-line bg-white pl-9 pr-3 text-sm text-ink placeholder:text-muted/80 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15" />
              
              </div>
              <p className="mt-2 px-1 text-[11px] text-muted">{languages.length} bahasa · diterjemahkan otomatis</p>
            </div>
            <ul data-lenis-prevent className="max-h-[min(60vh,22rem)] overflow-y-auto p-1.5" role="listbox" aria-label="Daftar bahasa">
              {filtered.length === 0 &&
            <li className="px-3 py-6 text-center text-sm text-muted">Bahasa tidak ditemukan</li>
            }
              {filtered.map((l) => {
              const active = l.code === current;
              return (
                <li key={l.code} role="option" aria-selected={active}>
                    <button
                    type="button"
                    disabled={busy}
                    onClick={() => choose(l.code)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors duration-150 disabled:opacity-60 ${
                    active ? 'bg-sand font-semibold text-navy' : 'text-ink hover:bg-sand'}`
                    }>
                    
                      <span className="min-w-0">
                        <span className="block truncate">{l.native}</span>
                        {l.en !== l.native && <span className="block truncate text-xs text-muted">{l.en}</span>}
                      </span>
                      {active && <CheckIcon className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />}
                    </button>
                  </li>);

            })}
            </ul>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}
