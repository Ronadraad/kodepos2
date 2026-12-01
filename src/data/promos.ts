import type { Promo } from '../types/product';

export const homePromos: Promo[] = [
{
  id: 'promo-tas',
  eyebrow: 'Promo terbatas',
  title: 'Tas Rajut Hemat hingga 15%',
  text: 'Berlaku untuk koleksi tas pilihan selama persediaan masih ada.',
  cta: 'Belanja Promo',
  to: '/katalog?kategori=tas',
  image: "/b73f738c-34d0-4da6-8633-9d7284755067.jpg",
  tone: 'sand'
},
{
  id: 'promo-dekor',
  eyebrow: 'Koleksi baru',
  title: 'Hangatkan Sudut Rumahmu',
  text: 'Sarung bantal, taplak renda, dan sarung pot bernuansa tempo dulu.',
  cta: 'Lihat Dekorasi',
  to: '/katalog?kategori=dekorasi',
  image: "/1a24e045-9514-42c5-acbf-c7ea541704de.jpg",
  tone: 'navy'
}];


export const catalogPromo: Promo = {
  id: 'promo-kelas',
  eyebrow: 'Kelas merajut',
  title: 'Belajar Merajut dari Nol, Bawa Pulang Karyamu',
  text: 'Kelas kecil maksimal 8 orang, semua alat & benang disediakan. Gratis 1 gulung benang untuk pendaftar bulan ini.',
  cta: 'Daftar Kelas',
  to: '/layanan/kelas-merajut',
  image: "/5eb3b8ed-e187-46d5-8335-d34970a7bb66.jpg",
  tone: 'navy'
};

export const catalogTopPromo: Promo = {
  id: 'promo-gratis-ongkir',
  eyebrow: 'Khusus bulan ini',
  title: 'Gratis Ongkir Se-Jawa Timur',
  text: 'Minimal belanja Rp250.000. Potongan otomatis dihitung admin saat konfirmasi pesanan.',
  cta: 'Mulai Belanja',
  to: '/katalog',
  image: "/adafe856-3653-47d3-9609-cda597c73b7d.jpg",
  tone: 'sand'
};