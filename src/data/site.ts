export const site = {
  name: 'Rona Draad',
  logo: "/Logo_Rona_Draad__Benang_Emas.png",
  phoneDisplay: '0858-6573-7107',
  phoneHref: 'tel:+6285865737107',
  whatsappNumber: '6285865737107',
  email: 'halo@ronadraad.id',
  address: 'Gg. Kereta No.10, Kejuron, Kec. Taman, Kota Madiun, Jawa Timur 63132',
  mapEmbed:
  'https://www.google.com/maps?q=Gg.%20Kereta%20No.10%2C%20Kejuron%2C%20Kec.%20Taman%2C%20Kota%20Madiun%2C%20Jawa%20Timur%2063132&output=embed',
  mapLink:
  'https://www.google.com/maps/search/?api=1&query=Gg.+Kereta+No.10,+Kejuron,+Taman,+Kota+Madiun,+Jawa+Timur+63132',
  instagram: 'https://www.instagram.com/ronadraad_?rpxt=MmV3cTh2Y2hvN2c5',
  tiktok: 'https://www.tiktok.com/@ronadraad_'
};

export const openingHours = [
{ day: 'Senin – Jumat', time: '08.00 – 17.00 WIB' },
{ day: 'Sabtu', time: '09.00 – 15.00 WIB' },
{ day: 'Minggu & libur nasional', time: 'Tutup' }];


export const navLinks = [
{ label: 'Beranda', to: '/' },
{ label: 'Katalog', to: '/katalog' },
{ label: 'Layanan', to: '/layanan' },
{ label: 'Tentang Kami', to: '/tentang' },
{ label: 'FAQ', to: '/faq' },
{ label: 'Kontak', to: '/kontak' }];


export const contactPurposes = [
'Pertanyaan produk',
'Pesanan kustom',
'Grosir',
'Kelas merajut',
'Lainnya'];


/** Pengiriman hanya ke wilayah Indonesia. */
export const paymentMethods = [
{ id: 'transfer', label: 'Transfer Bank', note: 'BCA / BRI / Mandiri', scope: 'ID' },
{ id: 'qris', label: 'QRIS / E-Wallet', note: 'GoPay, OVO, DANA, ShopeePay', scope: 'ID' },
{ id: 'cod', label: 'Bayar di Tempat', note: 'Khusus area Kota Madiun', scope: 'ID' }] as
const;


export const features = [
{ title: '100% Handmade', text: 'Dirajut tangan satu per satu' },
{ title: 'Desain Eksklusif', text: 'Pola orisinal Rona Draad' },
{ title: 'Kirim ke Seluruh Dunia', text: 'Dikemas rapi & aman' },
{ title: 'Bantuan via WhatsApp', text: 'Respon cepat di jam kerja' }];