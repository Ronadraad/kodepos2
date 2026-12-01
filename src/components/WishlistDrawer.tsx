import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HeartIcon, ShoppingBagIcon, XIcon } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import { useCart } from '../contexts/CartContext';
import { formatRupiah } from '../utils/currency';

const ease = [0.23, 1, 0.32, 1] as const;

export function WishlistDrawer() {
  const { items, isOpen, close, remove, clear } = useWishlist();
  const { addItem, openCart } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen &&
      <div className="fixed inset-0 z-50">
          <motion.div
          className="absolute inset-0 bg-navy-dark/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={close} />
        
          <motion.aside
          role="dialog"
          aria-modal="true"
          aria-label="Produk favorit"
          className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.28, ease }}>
          
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <h2 className="font-display text-2xl text-navy">Favorit</h2>
                {items.length > 0 && <p className="text-xs text-muted">{items.length} produk yang kamu sukai</p>}
              </div>
              <button type="button" onClick={close} aria-label="Tutup favorit" className="grid h-10 w-10 place-items-center rounded-full text-navy hover:bg-sand">
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            {items.length === 0 ?
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-sand text-gold-dark">
                  <HeartIcon className="h-7 w-7" />
                </span>
                <p className="mt-4 font-semibold text-navy">Belum ada produk favorit</p>
                <p className="mt-1 text-sm text-muted">Ketuk ikon hati di katalog untuk menyimpan rajutan yang kamu suka.</p>
                <Link to="/katalog" onClick={close} className="mt-6 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-cream">
                  Jelajahi Katalog
                </Link>
              </div> :

          <>
                <ul data-lenis-prevent className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  <AnimatePresence initial={false}>
                    {items.map((p) =>
                <motion.li
                  key={p.id}
                  layout
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-4 overflow-hidden py-5">
                  
                        <Link to={`/produk/${p.id}`} onClick={close} className="shrink-0">
                          <img src={p.image} alt={p.name} className="h-20 w-20 rounded-xl bg-sand object-cover" />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <Link to={`/produk/${p.id}`} onClick={close} className="min-w-0 truncate font-semibold text-ink hover:text-navy">
                              {p.name}
                            </Link>
                            <button
                        type="button"
                        onClick={() => remove(p.id)}
                        aria-label={`Hapus ${p.name} dari favorit`}
                        className="text-gold-dark hover:text-navy">
                        
                              <HeartIcon className="h-4 w-4 fill-current" />
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                            <p className="font-semibold text-navy">{formatRupiah(p.price)}</p>
                            <button
                        type="button"
                        onClick={() => {
                          addItem(p, 1, undefined, true);
                          openCart();
                        }}
                        className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-navy px-4 text-xs font-semibold text-cream transition-colors duration-150 hover:bg-navy-light">
                        
                              <ShoppingBagIcon className="h-3.5 w-3.5" />
                              Ke Keranjang
                            </button>
                          </div>
                        </div>
                      </motion.li>
                )}
                  </AnimatePresence>
                </ul>
                <div className="border-t border-line bg-white px-6 py-4">
                  <button type="button" onClick={clear} className="text-sm font-medium text-muted underline-offset-4 hover:text-navy hover:underline">
                    Kosongkan favorit
                  </button>
                </div>
              </>
          }
          </motion.aside>
        </div>
      }
    </AnimatePresence>);

}
