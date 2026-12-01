import type { Category, Product } from '../types/product';

const IMG = {
  tote: "/9e0ef4a6-e566-42de-b4a3-13a0b598352d.jpg",
  cardigan: "/d84214da-19ba-4bff-a548-d0d1a7edb6a1.jpg",
  bucket: "/f6ac80cf-cbcb-4ee0-8bf6-3b835942b5e1.jpg",
  amigurumi: "/9ea81373-75cc-4b91-9027-6bf048254312.jpg",
  doily: "/eff8edd4-1805-4b22-a372-27b44258fca3.jpg",
  scarf: "/4465fb4a-178f-43a8-85a8-cc87ee3d4304.jpg",
  pouch: "/b59bb5a4-06d0-4445-9a1f-20d597af9d1d.jpg",
  potcover: "/0f839f55-f260-4b73-8df2-6de97ce2023a.jpg",
  scrunchie: "/b3bfbcaa-218e-41b3-a28e-95bfd44e96cd.jpg",
  cushion: "/1c3b099b-57ec-44d1-aafa-4476a8ec0ac5.jpg",
  shoulder: "/ff3ac8db-8018-43cb-9644-d6d1e619ca8d.jpg",
  vest: "/c7594f18-294a-4884-8cde-6963ad2822b1.jpg",
  hero: "/adafe856-3653-47d3-9609-cda597c73b7d.jpg",
  hands: "/fe9ed19b-42ec-424e-b5f3-b6e393c30703.jpg",
  bags: "/b73f738c-34d0-4da6-8633-9d7284755067.jpg",
  decor: "/1a24e045-9514-42c5-acbf-c7ea541704de.jpg",
  studio: "/92e690c3-2eea-4bf1-a189-e6c0246ec16a.jpg"
};

export const images = IMG;

export const categories: Category[] = [
{ id: 'tas', label: 'Tas Rajut', image: IMG.tote },
{ id: 'pakaian', label: 'Pakaian', image: IMG.cardigan },
{ id: 'aksesoris', label: 'Aksesoris', image: IMG.bucket },
{ id: 'dekorasi', label: 'Dekorasi Rumah', image: IMG.cushion },
{ id: 'boneka', label: 'Boneka Amigurumi', image: IMG.amigurumi }];


export const products: Product[] = [
{
  id: 'tas-tote-mentari',
  name: 'Tas Tote Mentari',
  category: 'tas',
  price: 285000,
  originalPrice: 335000,
  rating: 4.9,
  reviews: 124,
  image: IMG.tote,
  gallery: [IMG.tote, IMG.bags, IMG.hero],
  badge: 'Terlaris',
  short: 'Tote rajut kuning mustard dengan gagang kayu bundar.',
  story:
  'Terinspirasi dari hangatnya matahari pagi di beranda rumah nenek, Tas Tote Mentari dirajut dengan tusuk single crochet yang rapat sehingga kokoh menampung kebutuhan harianmu. Gagang kayu jati belanda dipasang manual agar kuat dan nyaman digenggam.',
  details: ['Benang katun susu premium', 'Ukuran 32 × 26 × 10 cm', 'Gagang kayu bundar', 'Dilapisi furing kain dengan kantong dalam'],
  colors: ['Kuning Mustard', 'Krem', 'Biru Navy'],
  colorImages: {
    'Kuning Mustard': IMG.tote,
    'Krem': "/warna/tote-krem.jpg",
    'Biru Navy': "/warna/tote-biru-navy.jpg"
  }
},
{
  id: 'tas-bahu-samudra',
  name: 'Tas Bahu Samudra',
  category: 'tas',
  price: 325000,
  rating: 4.8,
  reviews: 86,
  image: IMG.shoulder,
  gallery: [IMG.shoulder, IMG.bags],
  badge: 'Baru',
  short: 'Tas bahu navy bertekstur kerang dengan rantai emas.',
  story:
  'Motif shell stitch pada Tas Bahu Samudra meniru riak ombak yang tenang. Dipadukan dengan rantai berwarna emas, tas ini cocok menemani acara santai hingga semi-formal.',
  details: ['Benang katun milk cotton', 'Ukuran 24 × 16 × 7 cm', 'Rantai emas bisa dilepas', 'Penutup kancing magnet'],
  colors: ['Biru Navy', 'Krem'],
  colorImages: {
    'Biru Navy': IMG.shoulder,
    'Krem': "/warna/shoulder-krem.jpg"
  }
},
{
  id: 'dompet-koin-senja',
  name: 'Dompet Koin Senja',
  category: 'tas',
  price: 75000,
  rating: 4.8,
  reviews: 152,
  image: IMG.pouch,
  gallery: [IMG.pouch, IMG.bags],
  short: 'Dompet mungil bermotif terakota dengan resleting emas.',
  story:
  'Warna terakota dan krem pada Dompet Koin Senja mengingatkan pada langit sore di kota kecil. Ukurannya pas untuk koin, kartu, atau lipstik di dalam tas.',
  details: ['Benang katun', 'Ukuran 13 × 10 cm', 'Resleting logam emas', 'Furing dalam'],
  colors: ['Terakota', 'Biru Navy'],
  colorImages: {
    'Terakota': IMG.pouch,
    'Biru Navy': "/warna/pouch-biru-navy.jpg"
  }
},
{
  id: 'kardigan-granny-nostalgia',
  name: 'Kardigan Granny Nostalgia',
  category: 'pakaian',
  price: 465000,
  originalPrice: 520000,
  rating: 4.9,
  reviews: 98,
  image: IMG.cardigan,
  gallery: [IMG.cardigan, IMG.hero, IMG.hands],
  badge: 'Promo',
  short: 'Kardigan granny square krem-navy bergaya vintage.',
  story:
  'Puluhan kotak granny square dirangkai satu per satu menjadi kardigan yang hangat namun tetap ringan untuk iklim tropis. Setiap kotak dirajut terpisah, sehingga tidak ada dua kardigan yang benar-benar sama.',
  details: ['Benang akrilik-katun lembut', 'Ukuran All Size (LD 100 cm)', 'Kancing kayu', 'Dirajut ± 5 hari'],
  colors: ['Krem Navy', 'Krem Kuning'],
  colorImages: {
    'Krem Navy': IMG.cardigan,
    'Krem Kuning': "/warna/cardigan-krem-kuning.jpg"
  }
},
{
  id: 'rompi-rajut-melati',
  name: 'Rompi Rajut Melati',
  category: 'pakaian',
  price: 245000,
  rating: 4.7,
  reviews: 64,
  image: IMG.vest,
  gallery: [IMG.vest, IMG.hands],
  badge: 'Baru',
  short: 'Rompi krem dengan sulaman bunga kuning kecil.',
  story:
  'Rompi Rajut Melati dibuat untuk dipadukan dengan kemeja maupun kaus. Bunga-bunga kecil berwarna kuning dirajut terpisah lalu dijahit tangan sebagai aksen manis.',
  details: ['Benang katun susu', 'Ukuran S / M / L', 'Bisa dicuci tangan', 'Dirajut ± 3 hari'],
  colors: ['Krem', 'Kuning Pastel'],
  colorImages: {
    'Krem': IMG.vest,
    'Kuning Pastel': "/warna/vest-kuning-pastel.jpg"
  }
},
{
  id: 'topi-bucket-laut',
  name: 'Topi Bucket Laut',
  category: 'aksesoris',
  price: 135000,
  rating: 4.8,
  reviews: 112,
  image: IMG.bucket,
  gallery: [IMG.bucket, IMG.hero],
  short: 'Bucket hat navy dengan garis kuning tipis.',
  story:
  'Topi Bucket Laut punya lingkar kepala yang fleksibel dan pinggiran yang bisa dibentuk. Teman setia untuk jalan-jalan sore atau liburan ke pantai.',
  details: ['Benang katun', 'Lingkar kepala 54–58 cm', 'Bisa dilipat', 'Unisex'],
  colors: ['Biru Navy', 'Krem', 'Kuning Mustard'],
  colorImages: {
    'Biru Navy': IMG.bucket,
    'Krem': "/warna/bucket-krem.jpg",
    'Kuning Mustard': "/warna/bucket-kuning-mustard.jpg"
  }
},
{
  id: 'syal-kepang-malam',
  name: 'Syal Kepang Malam',
  category: 'aksesoris',
  price: 175000,
  rating: 4.7,
  reviews: 57,
  image: IMG.scarf,
  gallery: [IMG.scarf, IMG.hands],
  short: 'Syal motif kepang navy dengan rumbai kuning.',
  story:
  'Motif kepang (cable knit) klasik yang hangat untuk perjalanan ke daerah sejuk atau ruangan ber-AC. Rumbai kuning mustard memberi sentuhan ceria.',
  details: ['Benang wol akrilik', 'Panjang 170 cm', 'Lebar 22 cm', 'Tidak gatal di kulit'],
  colors: ['Biru Navy', 'Abu Tua'],
  colorImages: {
    'Biru Navy': IMG.scarf,
    'Abu Tua': "/warna/scarf-abu-tua.jpg"
  }
},
{
  id: 'set-ikat-rambut-senja',
  name: 'Set Ikat Rambut Senja',
  category: 'aksesoris',
  price: 55000,
  rating: 4.9,
  reviews: 203,
  image: IMG.scrunchie,
  gallery: [IMG.scrunchie],
  badge: 'Terlaris',
  short: 'Isi 3 scrunchie rajut + 1 jepit bunga.',
  story:
  'Hadiah kecil yang selalu dicari. Set Ikat Rambut Senja berisi tiga scrunchie lembut dan satu jepit bunga rajut yang tidak merusak rambut.',
  details: ['Isi 4 pcs', 'Karet elastis lembut', 'Benang katun', 'Dikemas dalam kotak kado'],
  colors: ['Campuran']
},
{
  id: 'boneka-kelinci-kapas',
  name: 'Boneka Kelinci Kapas',
  category: 'boneka',
  price: 195000,
  rating: 4.9,
  reviews: 141,
  image: IMG.amigurumi,
  gallery: [IMG.amigurumi, IMG.hands],
  short: 'Amigurumi kelinci krem dengan syal navy mungil.',
  story:
  'Kelinci Kapas dirajut dengan teknik amigurumi menggunakan benang katun yang aman untuk anak. Diisi dakron premium sehingga empuk dan tidak mudah kempis.',
  details: ['Tinggi 25 cm', 'Isi dakron premium', 'Mata disulam (aman untuk balita)', 'Bisa request nama'],
  colors: ['Krem', 'Kuning Pastel'],
  colorImages: {
    'Krem': IMG.amigurumi,
    'Kuning Pastel': "/warna/amigurumi-kuning-pastel.jpg"
  }
},
{
  id: 'taplak-renda-nenek',
  name: 'Taplak Renda Nenek',
  category: 'dekorasi',
  price: 95000,
  rating: 4.8,
  reviews: 73,
  image: IMG.doily,
  gallery: [IMG.doily, IMG.decor],
  short: 'Doily renda bundar ala meja tamu tempo dulu.',
  story:
  'Taplak renda bundar yang dulu selalu ada di meja tamu nenek, kini hadir lagi dengan benang yang lebih awet. Cocok untuk alas vas, toples, atau properti foto.',
  details: ['Diameter 40 cm', 'Benang katun mercerized', 'Bisa dicuci', 'Disetrika dengan suhu rendah'],
  colors: ['Krem', 'Putih Gading'],
  colorImages: {
    'Krem': IMG.doily,
    'Putih Gading': "/warna/doily-putih-gading.jpg"
  }
},
{
  id: 'sarung-pot-belang',
  name: 'Sarung Pot Belang',
  category: 'dekorasi',
  price: 85000,
  originalPrice: 99000,
  rating: 4.7,
  reviews: 48,
  image: IMG.potcover,
  gallery: [IMG.potcover, IMG.decor],
  badge: 'Promo',
  short: 'Keranjang rajut bergaris untuk pot tanaman kecil.',
  story:
  'Ubah pot plastik biasa menjadi pajangan cantik. Sarung Pot Belang juga bisa dipakai sebagai wadah alat tulis atau kosmetik.',
  details: ['Diameter 14 cm', 'Tinggi 13 cm', 'Benang katun tebal', 'Bisa berdiri sendiri'],
  colors: ['Navy Krem', 'Kuning Krem'],
  colorImages: {
    'Navy Krem': IMG.potcover,
    'Kuning Krem': "/warna/potcover-kuning-krem.jpg"
  }
},
{
  id: 'sarung-bantal-bunga-matahari',
  name: 'Sarung Bantal Bunga Matahari',
  category: 'dekorasi',
  price: 215000,
  rating: 4.8,
  reviews: 69,
  image: IMG.cushion,
  gallery: [IMG.cushion, IMG.decor],
  short: 'Sarung bantal granny square motif bunga matahari.',
  story:
  'Sembilan kotak bunga matahari dirangkai menjadi sarung bantal yang langsung menghidupkan sofa atau kursi rotan. Bagian belakang dilengkapi resleting tersembunyi.',
  details: ['Ukuran 40 × 40 cm', 'Resleting tersembunyi', 'Tanpa isi bantal', 'Benang katun akrilik'],
  colors: ['Kuning Navy']
}];