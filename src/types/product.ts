export type CategoryId = 'tas' | 'pakaian' | 'aksesoris' | 'dekorasi' | 'boneka';

export interface Category {
  id: CategoryId;
  label: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  badge?: 'Terlaris' | 'Baru' | 'Promo';
  short: string;
  story: string;
  details: string[];
  colors: string[];
  /** Foto produk per pilihan warna (kunci = nama warna di `colors`). */
  colorImages?: Record<string, string>;
}

export interface Promo {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  to: string;
  image: string;
  tone: 'sand' | 'navy';
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  text: string;
  product: string;
}