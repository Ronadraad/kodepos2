import type { Testimonial } from '../types/product';

export const testimonials: Testimonial[] = [
{
  id: 't1',
  name: 'Anisa Rahmawati',
  city: 'Surabaya',
  rating: 5,
  text: 'Tas Tote Mentari-nya rapi banget, rajutannya padat dan warnanya persis seperti di foto. Langsung jadi tas andalan ke kantor.',
  product: 'Tas Tote Mentari'
},
{
  id: 't2',
  name: 'Dimas Prasetyo',
  city: 'Yogyakarta',
  rating: 5,
  text: 'Pesan boneka kustom untuk hadiah anak, adminnya sabar banget waktu revisi warna. Hasilnya bikin anak saya nggak mau lepas.',
  product: 'Pesanan Kustom'
},
{
  id: 't3',
  name: 'Sri Wahyuni',
  city: 'Madiun',
  rating: 5,
  text: 'Ikut kelas merajut dasar, suasananya hangat dan pengajarnya telaten. Pulang-pulang sudah bisa bikin tatakan gelas sendiri.',
  product: 'Kelas Merajut'
},
{
  id: 't4',
  name: 'Clara Hendrawan',
  city: 'Jakarta',
  rating: 4,
  text: 'Kardigannya cantik dan adem dipakai. Pengiriman sedikit lebih lama karena pre-order, tapi worth it untuk kualitasnya.',
  product: 'Kardigan Granny Nostalgia'
}];


export const ratingSummary = {
  average: 4.9,
  total: 1280,
  breakdown: [
  { stars: 5, percent: 88 },
  { stars: 4, percent: 9 },
  { stars: 3, percent: 2 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 0 }]

};