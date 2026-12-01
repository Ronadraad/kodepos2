import { imageForColor } from '../utils/colors';
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MinusIcon, PlusIcon, ShoppingBagIcon, Trash2Icon, XIcon } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { formatRupiah } from '../utils/currency';

const ease = [0.23, 1, 0.32, 1] as const;

export function CartDrawer() {
  const { items, subtotal, isCartOpen, closeCart, updateQty, removeItem, openCheckout } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeCart();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isCartOpen, closeCart]);

  return (
    <AnimatePresence>
      {isCartOpen &&
      <div className="fixed inset-0 z-50">
          <motion.div
          className="absolute inset-0 bg-navy-dark/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeCart} />
        
          <motion.aside
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang belanja"
          className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.28, ease }}>
          
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="font-display text-2xl text-navy">Keranjang</h2>
              <button type="button" onClick={closeCart} aria-label="Tutup keranjang" className="grid h-10 w-10 place-items-center rounded-full text-navy hover:bg-sand">
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            {items.length === 0 ?
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-sand text-navy">
                  <ShoppingBagIcon className="h-7 w-7" />
                </span>
                <p className="mt-4 font-semibold text-navy">Keranjangmu masih kosong</p>
                <p className="mt-1 text-sm text-muted">Yuk, pilih rajutan favoritmu dari katalog.</p>
                <Link to="/katalog" onClick={closeCart} className="mt-6 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-cream">
                  Lihat Katalog
                </Link>
              </div> :

          <>
                <ul data-lenis-prevent className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {items.map((item) =>
              <li key={item.key} className="flex gap-4 py-5">
                      <img src={imageForColor(item.product, item.color)} alt={item.product.name} className="h-20 w-20 shrink-0 rounded-xl bg-sand object-cover" />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-ink">{item.product.name}</p>
                            <p className="text-xs text-muted">Warna: {item.color}</p>
                          </div>
                          <button type="button" onClick={() => removeItem(item.key)} aria-label={`Hapus ${item.product.name}`} className="text-muted hover:text-navy">
                            <Trash2Icon className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center rounded-full border border-line bg-white">
                            <button type="button" onClick={() => updateQty(item.key, item.qty - 1)} aria-label="Kurangi" className="grid h-8 w-8 place-items-center text-navy">
                              <MinusIcon className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold" aria-live="polite">{item.qty}</span>
                            <button type="button" onClick={() => updateQty(item.key, item.qty + 1)} aria-label="Tambah" className="grid h-8 w-8 place-items-center text-navy">
                              <PlusIcon className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="font-semibold text-navy">{formatRupiah(item.product.price * item.qty)}</p>
                        </div>
                      </div>
                    </li>
              )}
                </ul>
                <div className="border-t border-line bg-white px-6 py-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted">Subtotal</span>
                    <span className="text-lg font-semibold text-navy">{formatRupiah(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">Ongkos kirim dikonfirmasi admin via WhatsApp.</p>
                  <button type="button" onClick={openCheckout} className="mt-4 h-12 w-full rounded-full bg-navy text-sm font-semibold text-cream transition-colors duration-150 hover:bg-navy-light">
                    Lanjut ke Pembayaran
                  </button>
                </div>
              </>
          }
          </motion.aside>
        </div>
      }
    </AnimatePresence>);

}