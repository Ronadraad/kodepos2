import React from 'react';
import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="bg-knit mx-auto flex max-w-7xl flex-col items-center px-5 py-24 text-center">
      <p className="font-display text-7xl text-gold">404</p>
      <h1 className="mt-4 font-display text-3xl text-navy">Benangnya terputus di sini</h1>
      <p className="mt-2 text-muted">Halaman yang kamu cari tidak ditemukan.</p>
      <Link to="/" className="mt-8 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-cream">
        Kembali ke Beranda
      </Link>
    </div>);

}