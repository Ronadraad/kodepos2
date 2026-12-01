import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { products } from '../data/products';
import type { Product } from '../types/product';

const STORAGE_KEY = 'rd-wishlist';

interface WishlistContextValue {
  /** Produk yang disukai, urutan terbaru di depan. */
  items: Product[];
  count: number;
  isLiked: (id: string) => boolean;
  toggle: (product: Product) => void;
  remove: (id: string) => void;
  clear: () => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

function readIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }: {children: React.ReactNode;}) {
  const [ids, setIds] = useState<string[]>(readIds);
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      /* abaikan */
    }
  }, [ids]);

  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  const toggle = useCallback((product: Product) => {
    setIds((prev) => {
      if (prev.includes(product.id)) return prev.filter((i) => i !== product.id);
      return [product.id, ...prev];
    });
  }, []);

  const remove = useCallback((id: string) => setIds((prev) => prev.filter((i) => i !== id)), []);
  const clear = useCallback(() => setIds([]), []);

  const value = useMemo<WishlistContextValue>(() => {
    const items = ids.map((id) => products.find((p) => p.id === id)).filter((p): p is Product => Boolean(p));
    const set = new Set(items.map((p) => p.id));
    return {
      items,
      count: items.length,
      isLiked: (id) => set.has(id),
      toggle,
      remove,
      clear,
      isOpen,
      open,
      close
    };
  }, [ids, toggle, remove, clear, isOpen, open, close]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist harus dipakai di dalam WishlistProvider');
  return ctx;
}

/** Toggle suka + notifikasi singkat. Dipakai kartu produk & halaman detail. */
export function useLikeToggle(product: Product) {
  const { isLiked, toggle, open } = useWishlist();
  const liked = isLiked(product.id);
  const onToggle = useCallback(() => {
    toggle(product);
    if (!liked) {
      toast.success(`${product.name} disimpan ke Favorit`, {
        action: { label: 'Lihat', onClick: open }
      });
    }
  }, [toggle, product, liked, open]);
  return { liked, onToggle };
}
