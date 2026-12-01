import type { Service, WholesaleTier } from '../types/service';

export const services: Service[] = [
{
  slug: 'pesanan-kustom',
  title: 'Pesanan Kustom',
  tagline: 'Rajutan yang dibuat khusus untukmu',
  short: 'Wujudkan tas, pakaian, boneka, atau hadiah personal dengan warna, ukuran, dan detail pilihanmu sendiri.',
  image: "/98236aad-49ac-4e63-9c73-a117596c1445.jpg",
  intro: [
  'Punya bayangan tas impian, ingin kardigan dengan warna favorit, atau butuh hadiah yang tidak ada duanya? Tim perajin Rona Draad siap mewujudkannya dari sketsa hingga jadi.',
  'Kamu bisa mengirim foto referensi, memilih warna benang dari katalog kami, dan menambahkan detail personal seperti inisial nama atau ukuran khusus.'],

  highlights: [
  { label: 'Waktu pengerjaan', value: '7–21 hari' },
  { label: 'Uang muka', value: '50%' },
  { label: 'Revisi desain', value: 'Hingga 2×' }],

  steps: [
  { title: 'Konsultasi', text: 'Ceritakan ide, kirim referensi, dan tentukan ukuran lewat WhatsApp.' },
  { title: 'Desain & penawaran', text: 'Kami kirim sketsa, pilihan benang, estimasi harga, dan waktu pengerjaan.' },
  { title: 'Pengerjaan', text: 'Setelah DP 50%, perajin mulai merajut. Kamu mendapat foto progres berkala.' },
  { title: 'Pelunasan & kirim', text: 'Karya dicek kualitasnya, lalu dikirim setelah pelunasan.' }],

  packagesTitle: 'Perkiraan harga',
  packages: [
  { name: 'Aksesoris kustom', price: 'Mulai Rp75.000', note: 'Gantungan kunci, scrunchie, topi', features: ['Pilih warna bebas', 'Tambah inisial nama', 'Selesai 7–10 hari'] },
  { name: 'Tas kustom', price: 'Mulai Rp250.000', note: 'Tote, tas bahu, clutch', features: ['Ukuran sesuai kebutuhan', 'Pilihan furing & gagang', 'Selesai 10–14 hari'] },
  { name: 'Pakaian & boneka', price: 'Mulai Rp350.000', note: 'Kardigan, rompi, amigurumi', features: ['Sesuai ukuran badan', 'Desain motif pribadi', 'Selesai 14–21 hari'] }],

  faqs: [
  { q: 'Apakah bisa pesan hanya 1 buah?', a: 'Bisa. Pesanan kustom tidak memiliki minimal jumlah.' },
  { q: 'Bagaimana jika hasilnya tidak sesuai?', a: 'Kami memberikan revisi hingga 2 kali selama masih sesuai dengan desain yang disepakati.' },
  { q: 'Bisa kirim ke luar kota?', a: 'Bisa, kami mengirim ke seluruh Indonesia melalui ekspedisi pilihanmu.' }],

  purpose: 'Pesanan kustom'
},
{
  slug: 'grosir',
  title: 'Grosir',
  tagline: 'Rajutan lokal untuk toko dan mitra bisnis',
  short: 'Harga khusus reseller, suvenir perusahaan, hingga pesanan ratusan pcs dengan kontrol kualitas yang konsisten.',
  image: "/d3b04cab-f39c-483a-954f-525d5ba7ff2e.jpg",
  intro: [
  'Rona Draad bekerja sama dengan perajin rumahan di sekitar Madiun untuk memproduksi rajutan dalam jumlah besar tanpa meninggalkan kualitas handmade.',
  'Cocok untuk butik, toko oleh-oleh, suvenir acara, dan merchandise perusahaan. Kami membantu kemasan dan label merek.'],

  highlights: [
  { label: 'Minimal pesanan', value: '24 pcs/model' },
  { label: 'Potongan harga', value: 'Hingga 25%' },
  { label: 'Pengiriman', value: 'Seluruh dunia' }],

  steps: [
  { title: 'Kirim kebutuhan', text: 'Sampaikan model, jumlah, target harga, dan tujuan pengiriman.' },
  { title: 'Sampel', text: 'Kami buat sampel untuk disetujui sebelum produksi massal.' },
  { title: 'Produksi', text: 'Dikerjakan perajin rumahan dengan standar ukuran dan warna yang sama.' },
  { title: 'QC & pengiriman', text: 'Setiap produk dicek, dikemas, dan dikirim beserta dokumennya.' }],

  packagesTitle: 'Tingkat harga grosir',
  packages: [
  { name: 'Reseller', price: 'Potongan 10%', note: '24–49 pcs per model', features: ['Cocok untuk butik & online shop', 'Foto produk boleh dipakai', 'Produksi 2–3 minggu'] },
  { name: 'Grosir', price: 'Potongan 15%', note: '50–99 pcs per model', features: ['Label merek sendiri', 'Kemasan kustom', 'Produksi 3–4 minggu'] },
  { name: 'Mitra besar', price: 'Potongan 25%', note: '100 pcs ke atas', features: ['Pendampingan khusus pesanan besar', 'Sampel gratis 1 model', 'Jadwal produksi prioritas'] }],

  faqs: [
  { q: 'Apakah pesanan grosir bisa dikirim ke seluruh Indonesia?', a: 'Bisa. Tulis kota tujuan saat meminta penawaran, lalu admin akan mengonfirmasi ongkos kirim dan estimasi waktunya. Saat ini kami hanya mengirim ke wilayah Indonesia.' },
  { q: 'Apakah bisa mencampur model?', a: 'Bisa, selama setiap model memenuhi minimal 24 pcs.' },
  { q: 'Bagaimana sistem pembayarannya?', a: 'DP 50% setelah sampel disetujui, pelunasan sebelum barang dikirim.' }],

  purpose: 'Grosir'
},
{
  slug: 'kelas-merajut',
  title: 'Kelas Merajut',
  tagline: 'Belajar merajut dengan santai dan menyenangkan',
  short: 'Kelas kecil untuk pemula hingga mahir, offline di studio Madiun maupun online lewat video call.',
  image: "/5eb3b8ed-e187-46d5-8335-d34970a7bb66.jpg",
  intro: [
  'Kami percaya merajut bukan hanya keterampilan, tetapi juga cara untuk beristirahat dan berkarya. Di kelas Rona Draad, kamu belajar dari dasar dengan suasana hangat seperti di rumah sendiri.',
  'Semua alat dan benang disediakan. Kamu cukup datang, belajar, dan pulang membawa karya buatan tanganmu sendiri.'],

  highlights: [
  { label: 'Durasi', value: '3 jam/sesi' },
  { label: 'Peserta', value: 'Maks. 8 orang' },
  { label: 'Lokasi', value: 'Studio & online' }],

  steps: [
  { title: 'Pilih kelas', text: 'Tentukan kelas sesuai minat dan tingkat kemampuanmu.' },
  { title: 'Daftar & bayar', text: 'Isi formulir di bawah, lalu konfirmasi jadwal via WhatsApp.' },
  { title: 'Belajar bersama', text: 'Praktik langsung dengan pendampingan pengajar.' },
  { title: 'Bawa pulang karya', text: 'Karyamu dibawa pulang, plus modul pola untuk latihan di rumah.' }],

  packagesTitle: 'Pilihan kelas',
  packages: [
  { name: 'Kelas Dasar', price: 'Rp150.000', note: 'Pemula, 1 sesi', features: ['Tusuk dasar crochet', 'Membuat tatakan gelas', 'Hakpen & benang dibawa pulang'] },
  { name: 'Kelas Amigurumi', price: 'Rp225.000', note: 'Pemula–menengah, 2 sesi', features: ['Teknik magic ring', 'Membuat boneka mini', 'Modul pola digital'] },
  { name: 'Kelas Tas Rajut', price: 'Rp275.000', note: 'Menengah, 2 sesi', features: ['Membaca pola tas', 'Memasang gagang & furing', 'Tas jadi dibawa pulang'] }],

  faqs: [
  { q: 'Saya belum pernah merajut sama sekali, boleh ikut?', a: 'Tentu! Kelas Dasar dirancang khusus untuk yang baru pertama kali memegang hakpen.' },
  { q: 'Apakah ada kelas privat?', a: 'Ada. Kelas privat bisa diatur sesuai jadwalmu dengan biaya tambahan.' },
  { q: 'Bagaimana kelas online berlangsung?', a: 'Melalui video call. Paket alat dan benang kami kirim ke alamatmu sebelum kelas dimulai.' }],

  purpose: 'Kelas merajut'
}];


export const wholesaleTiers: WholesaleTier[] = [
{ name: 'Eceran', min: 1, max: 23, discount: 0 },
{ name: 'Reseller', min: 24, max: 49, discount: 0.1 },
{ name: 'Grosir', min: 50, max: 99, discount: 0.15 },
{ name: 'Mitra besar', min: 100, max: null, discount: 0.25 }];