import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeartIcon, ShoppingBagIcon } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useLikeToggle } from '../contexts/WishlistContext';
import { StarRating } from './StarRating';
import { formatRupiah } from '../utils/currency';
import type { Product } from '../types/product';

export function ProductCard({ product, index = 0 }: {product: Product;index?: number;}) {
  const { addItem } = useCart();
  const { liked, onToggle } = useLikeToggle(product);

  return (
    <motion.article
      className="group flex flex-col"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1], delay: (index % 4) * 0.07 }}
      whileHover={{ y: -4 }}>
      <div className="relative overflow-hidden rounded-2xl bg-sand">
        <Link to={`/produk/${product.id}`} aria-label={product.name}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="aspect-square w-full object-cover transition-transform duration-300 ease-out-soft group-hover:scale-[1.03]" />
          
        </Link>
        {product.badge &&
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${
          product.badge === 'Promo' ? 'bg-navy text-cream' : product.badge === 'Baru' ? 'bg-cream text-navy' : 'bg-gold text-navy-dark'}`
          }>
          
            {product.badge}
          </span>
        }
        <motion.button
          type="button"
          onClick={onToggle}
          whileTap={{ scale: 0.85 }}
          aria-pressed={liked}
          aria-label={liked ? `Hapus ${product.name} dari favorit` : `Suka ${product.name}`}
          title={liked ? 'Hapus dari favorit' : 'Suka'}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-navy shadow-sm backdrop-blur transition-colors duration-150 hover:bg-cream">
          
          <motion.span key={String(liked)} initial={{ scale: liked ? 0.4 : 1 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 15 }} className="grid place-items-center">
            <HeartIcon className={`h-[18px] w-[18px] ${liked ? 'fill-gold-dark text-gold-dark' : ''}`} />
          </motion.span>
        </motion.button>
      </div>
      <div className="mt-3 flex flex-1 flex-col">
        <Link to={`/produk/${product.id}`} className="text-[15px] font-semibold leading-snug text-ink hover:text-navy">
          {product.name}
        </Link>
        <div className="mt-1 flex items-center gap-1.5 text-xs text-muted">
          <StarRating rating={product.rating} />
          <span>
            {product.rating.toString().replace('.', ',')} ({product.reviews})
          </span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div className="leading-tight">
            <p className="font-semibold text-navy">{formatRupiah(product.price)}</p>
            {product.originalPrice &&
            <p className="text-xs text-muted line-through">{formatRupiah(product.originalPrice)}</p>
            }
          </div>
          <button
            type="button"
            onClick={() => addItem(product)}
            aria-label={`Tambah ${product.name} ke keranjang`}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy text-cream transition-[transform,background-color] duration-150 hover:bg-navy-light active:scale-95">
            
            <ShoppingBagIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>);

}