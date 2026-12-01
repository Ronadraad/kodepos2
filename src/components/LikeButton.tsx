import React from 'react';
import { motion } from 'framer-motion';
import { HeartIcon } from 'lucide-react';
import { useLikeToggle } from '../contexts/WishlistContext';
import type { Product } from '../types/product';

/** Tombol suka berukuran besar untuk halaman detail produk. */
export function LikeButton({ product }: {product: Product;}) {
  const { liked, onToggle } = useLikeToggle(product);
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileTap={{ scale: 0.92 }}
      aria-pressed={liked}
      aria-label={liked ? 'Hapus dari favorit' : 'Simpan ke favorit'}
      title={liked ? 'Hapus dari favorit' : 'Simpan ke favorit'}
      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border transition-colors duration-150 ${
      liked ? 'border-gold-dark bg-gold/15 text-gold-dark' : 'border-line bg-white text-navy hover:border-navy'}`
      }>
      
      <motion.span key={String(liked)} initial={{ scale: liked ? 0.4 : 1 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 15 }} className="grid place-items-center">
        <HeartIcon className={`h-5 w-5 ${liked ? 'fill-gold-dark' : ''}`} />
      </motion.span>
    </motion.button>);

}
