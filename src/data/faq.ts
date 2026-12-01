export interface FaqItem {
  q: string;
  a: string;
  tag: string;
}

export const faqItems: FaqItem[] = [
{
  tag: 'Produk',
  q: 'Apakah semua produk Rona Draad benar-benar dirajut tangan?',
  a: 'Ya, setiap produk dirajut tangan satu per satu oleh perajin rumahan kami di sekitar Madiun. Karena dibuat dengan tangan, warna dan ukuran bisa sedikit berbeda dari foto (sekitar ±1–2 cm). Itu justru ciri khas karya handmade.'
},
{
  tag: 'Pemesanan',
  q: 'Bagaimana cara memesan dan pembayaran apa saja yang tersedia?',
  a: 'Pilih produk di katalog, masukkan ke keranjang, lalu kirim pesanan lewat WhatsApp. Admin akan mengonfirmasi stok dan ongkos kirim. Pembayaran bisa lewat transfer bank (BCA, BRI, Mandiri), QRIS atau e-wallet, dan bayar di tempat khusus area Kota Madiun. Saat ini kami mengirim ke seluruh wilayah Indonesia.'
},
{
  tag: 'Pesanan Kustom',
  q: 'Berapa lama pengerjaan pesanan kustom, dan apakah bisa pesan satu buah saja?',
  a: 'Bisa, pesanan kustom tidak ada minimal jumlah. Pengerjaan memakan waktu 7–21 hari tergantung jenis produk, dengan uang muka 50%. Kamu juga mendapat revisi desain hingga 2 kali dan foto progres selama proses merajut.'
},
{
  tag: 'Grosir',
  q: 'Apakah Rona Draad melayani pembelian grosir?',
  a: 'Tentu. Minimal pesanan 24 pcs per model dengan potongan harga 10% (reseller), 15% (grosir), hingga 25% untuk mitra besar mulai 100 pcs. Kami juga membantu label merek dan kemasan kustom.'
},
{
  tag: 'Penukaran',
  q: 'Bagaimana jika barang yang saya terima cacat produksi?',
  a: 'Ajukan penukaran maksimal 3 hari setelah barang diterima dan sertakan video unboxing sebagai bukti. Hubungi kami lewat WhatsApp, lalu tim akan membantu memprosesnya secepat mungkin.'
}];
