import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { products } from '../data/products';
import type { Product } from '../types/product';

const CART_KEY = 'rd-cart';

function readCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.
    map((r: {productId: string;qty: number;color: string;}) => {
      const product = products.find((p) => p.id === r.productId);
      return product && r.qty > 0 ? { key: `${product.id}__${r.color}`, product, qty: r.qty, color: r.color } : null;
    }).
    filter((x): x is CartItem => x !== null);
  } catch {
    return [];
  }
}

export interface CartItem {
  key: string;
  product: Product;
  qty: number;
  color: string;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (product: Product, qty?: number, color?: string, silent?: boolean) => void;
  updateQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isCheckoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: {children: React.ReactNode;}) {
  const [items, setItems] = useState<CartItem[]>(readCart);

  // Simpan keranjang agar tidak hilang saat halaman dimuat ulang (mis. setelah ganti bahasa)
  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items.map((i) => ({ productId: i.product.id, qty: i.qty, color: i.color }))));
    } catch {
      /* abaikan */
    }
  }, [items]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const openCheckout = useCallback(() => {
    setCartOpen(false);
    setCheckoutOpen(true);
  }, []);
  const closeCheckout = useCallback(() => setCheckoutOpen(false), []);

  const addItem = useCallback(
    (product: Product, qty = 1, color?: string, silent = false) => {
      const chosen = color ?? product.colors[0];
      const key = `${product.id}__${chosen}`;
      setItems((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) => i.key === key ? { ...i, qty: i.qty + qty } : i);
        }
        return [...prev, { key, product, qty, color: chosen }];
      });
      if (!silent) {
        toast.success(`${product.name} masuk ke keranjang`, {
          action: { label: 'Lihat', onClick: () => setCartOpen(true) }
        });
      }
    },
    []
  );

  const updateQty = useCallback((key: string, qty: number) => {
    setItems((prev) =>
    qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => i.key === key ? { ...i, qty } : i)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = items.reduce((sum, i) => sum + i.qty * i.product.price, 0);
    return {
      items,
      count,
      subtotal,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
      isCheckoutOpen,
      openCheckout,
      closeCheckout
    };
  }, [items, addItem, updateQty, removeItem, clearCart, isCartOpen, openCart, closeCart, isCheckoutOpen, openCheckout, closeCheckout]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart harus dipakai di dalam CartProvider');
  return ctx;
}