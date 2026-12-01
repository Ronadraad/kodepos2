import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HeartIcon, MenuIcon, ReceiptTextIcon, SearchIcon, ShoppingBagIcon, XIcon } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useOrders } from '../contexts/OrderContext';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';
import { navLinks } from '../data/site';
import { Logo } from './Logo';
import { WhatsAppIcon } from './SocialIcons';
import { buildWhatsAppLink } from '../utils/whatsapp';

export function Header() {
  const { count, openCart } = useCart();
  const { count: likeCount, open: openWishlist } = useWishlist();
  const { orders } = useOrders();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/katalog?q=${encodeURIComponent(q)}` : '/katalog');
  };

  const searchField = (id: string) =>
  <form onSubmit={submit} role="search" className="relative w-full">
      <label htmlFor={id} className="sr-only">
        Cari produk
      </label>
      <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
      <input
      id={id}
      type="search"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Cari tas, kardigan, boneka…"
      className="h-11 w-full rounded-full border border-line bg-white pl-10 pr-4 text-sm text-ink placeholder:text-muted/80 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15" />
    
    </form>;


  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-4 sm:px-8 lg:h-20">
        <Link to="/" aria-label="Rona Draad — Beranda" className="shrink-0">
          <Logo className="h-12 w-[88px] lg:h-14 lg:w-[104px]" />
        </Link>

        <nav aria-label="Navigasi utama" className="ml-4 hidden items-center gap-1 lg:flex">
          {navLinks.map((l) =>
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            className={({ isActive }) =>
            `whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
            isActive ? 'bg-sand text-navy' : 'text-muted hover:text-navy'}`

            }>
            
              {l.label}
            </NavLink>
          )}
        </nav>

        <div className="ml-auto flex items-center gap-0.5 sm:gap-1.5">
          <div className="hidden w-64 md:block xl:w-72">{searchField('search-desktop')}</div>
          <LanguageSwitcher />
          <ThemeToggle />
          <Link
            to="/pesanan"
            aria-label={`Riwayat pesanan, ${orders.length} pesanan`}
            title="Riwayat pesanan"
            className="relative hidden h-10 w-10 place-items-center rounded-full text-navy transition-colors duration-150 hover:bg-sand sm:grid sm:h-11 sm:w-11">
            
            <ReceiptTextIcon className="h-5 w-5" />
            {orders.length > 0 &&
            <span className="absolute right-0 top-0 grid h-5 min-w-[20px] place-items-center rounded-full bg-gold px-1 text-[11px] font-bold text-navy-dark">
                {orders.length}
              </span>
            }
          </Link>
          <button
            type="button"
            onClick={openWishlist}
            aria-label={`Buka favorit, ${likeCount} produk`}
            title="Favorit"
            className="relative grid h-10 w-10 place-items-center rounded-full text-navy transition-colors duration-150 hover:bg-sand sm:h-11 sm:w-11">
            
            <HeartIcon className={`h-5 w-5 ${likeCount > 0 ? 'fill-gold-dark text-gold-dark' : ''}`} />
            {likeCount > 0 &&
            <span className="absolute right-0 top-0 grid h-5 min-w-[20px] place-items-center rounded-full bg-gold px-1 text-[11px] font-bold text-navy-dark">
                {likeCount}
              </span>
            }
          </button>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Buka keranjang, ${count} barang`}
            className="relative grid h-10 w-10 place-items-center rounded-full text-navy transition-colors duration-150 hover:bg-sand sm:h-11 sm:w-11">
            
            <ShoppingBagIcon className="h-5 w-5" />
            {count > 0 &&
            <span className="absolute right-0.5 top-0.5 grid h-5 min-w-[20px] place-items-center rounded-full bg-gold px-1 text-[11px] font-bold text-navy-dark">
                {count}
              </span>
            }
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            className="grid h-10 w-10 place-items-center rounded-full text-navy transition-colors duration-150 hover:bg-sand sm:h-11 sm:w-11 lg:hidden">
            
            {menuOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen &&
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="border-t border-line bg-cream px-5 pb-6 pt-4 sm:px-8 lg:hidden">
          
            <div className="md:hidden">{searchField('search-mobile')}</div>
            <nav aria-label="Navigasi seluler" className="mt-3 flex flex-col">
              {navLinks.map((l) =>
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
              `border-b border-line py-3.5 text-base font-medium ${isActive ? 'text-navy' : 'text-ink'}`
              }>
              
                  {l.label}
                </NavLink>
            )}
              <NavLink
              to="/pesanan"
              className={({ isActive }) =>
              `flex items-center justify-between border-b border-line py-3.5 text-base font-medium ${isActive ? 'text-navy' : 'text-ink'}`
              }>
              
                Riwayat Pesanan
                {orders.length > 0 && <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-navy-dark">{orders.length}</span>}
              </NavLink>
            </nav>
            <a
            href={buildWhatsAppLink('Halo Rona Draad, saya ingin bertanya.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex h-12 items-center justify-center gap-2 rounded-full bg-navy text-sm font-semibold text-cream">
            
              <WhatsAppIcon className="h-4 w-4" />
              Hubungi Kami
            </a>
          </motion.div>
        }
      </AnimatePresence>
    </header>);

}