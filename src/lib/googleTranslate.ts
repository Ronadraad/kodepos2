import { SOURCE_LANGUAGE } from '../data/languages';

/**
 * Integrasi Google Website Translator dengan antarmuka sendiri.
 * - Widget bawaan Google disembunyikan (lihat index.css), pemilihan bahasa lewat <LanguageSwitcher />.
 * - Pilihan bahasa disimpan di cookie `googtrans` (dibaca Google) dan localStorage.
 */

const SCRIPT_ID = 'google-translate-script';
const CONTAINER_ID = 'google_translate_element';
const STORAGE_KEY = 'rd-lang';

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {translate?: {TranslateElement: new (opts: Record<string, unknown>, id: string) => unknown;};};
  }
}

let loading: Promise<HTMLSelectElement | null> | null = null;

export function getSavedLanguage(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) || SOURCE_LANGUAGE;
  } catch {
    return SOURCE_LANGUAGE;
  }
}

function writeCookie(code: string) {
  const host = location.hostname;
  if (code === SOURCE_LANGUAGE) {
    const expired = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    document.cookie = `googtrans=; ${expired}`;
    document.cookie = `googtrans=; ${expired}; domain=${host}`;
    document.cookie = `googtrans=; ${expired}; domain=.${host}`;
    return;
  }
  const value = `/${SOURCE_LANGUAGE}/${code}`;
  document.cookie = `googtrans=${value}; path=/; max-age=31536000`;
  // Beberapa browser/hosting membutuhkan cookie dengan domain eksplisit
  if (host.includes('.')) document.cookie = `googtrans=${value}; path=/; domain=${host}; max-age=31536000`;
}

function findCombo(): HTMLSelectElement | null {
  return document.querySelector<HTMLSelectElement>('select.goog-te-combo');
}

/** Memuat skrip Google (sekali saja) dan menunggu dropdown tersembunyinya tersedia. */
export function loadTranslator(): Promise<HTMLSelectElement | null> {
  if (loading) return loading;
  loading = new Promise((resolve) => {
    const existing = findCombo();
    if (existing) return resolve(existing);

    if (!document.getElementById(CONTAINER_ID)) {
      const div = document.createElement('div');
      div.id = CONTAINER_ID;
      div.className = 'rd-gt-host';
      document.body.appendChild(div);
    }

    window.googleTranslateElementInit = () => {
      try {
        new window.google!.translate!.TranslateElement(
          { pageLanguage: SOURCE_LANGUAGE, autoDisplay: false },
          CONTAINER_ID
        );
      } catch {
        resolve(null);
        return;
      }
      // Dropdown dibuat sedikit setelah init
      let tries = 0;
      const timer = window.setInterval(() => {
        const combo = findCombo();
        if (combo || ++tries > 60) {
          window.clearInterval(timer);
          resolve(combo);
        }
      }, 100);
    };

    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    script.onerror = () => {
      loading = null; // izinkan coba lagi (mis. saat koneksi pulih)
      resolve(null);
    };
    document.head.appendChild(script);
  });
  return loading;
}

/** Menerapkan bahasa. Mengembalikan false jika terjemahan tidak dapat dimuat (mis. offline). */
export async function applyLanguage(code: string): Promise<boolean> {
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch {
    /* abaikan */
  }
  writeCookie(code);

  // Kembali ke bahasa asli: bersihkan terjemahan lalu muat ulang agar DOM benar-benar asli
  if (code === SOURCE_LANGUAGE) {
    if (document.documentElement.classList.contains('translated-ltr') || document.documentElement.classList.contains('translated-rtl')) {
      location.reload();
    }
    return true;
  }

  const combo = await loadTranslator();
  if (!combo) return false;

  const has = Array.from(combo.options).some((o) => o.value === code);
  if (!has) {
    location.reload(); // cookie sudah di-set, Google akan menerjemahkan saat dimuat ulang
    return true;
  }
  combo.value = code;
  combo.dispatchEvent(new Event('change'));
  return true;
}

/**
 * Google Translate membungkus teks dengan <font>, sehingga React bisa error saat
 * menghapus/menyisipkan node yang sudah dipindah. Patch ini mencegah crash tersebut.
 */
export function patchDomForTranslation() {
  if (typeof Node === 'undefined' || (Node.prototype as any).__rdPatched) return;
  const origRemove = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) {
      if (child.parentNode) return child.parentNode.removeChild(child) as T;
      return child;
    }
    return origRemove.call(this, child) as T;
  };
  const origInsert = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, newNode: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) {
      return origInsert.call(this, newNode, null) as T;
    }
    return origInsert.call(this, newNode, ref) as T;
  };
  (Node.prototype as any).__rdPatched = true;
}
