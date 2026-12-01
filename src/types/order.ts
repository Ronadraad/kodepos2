export interface OrderItem {
  productId: string;
  name: string;
  color: string;
  qty: number;
  price: number;
  image: string;
}

export type OrderStatus = 'menunggu';

export interface Order {
  /** Nomor resi unik, mis. RD-261125-K7P2 */
  number: string;
  /** Waktu pesanan dibuat (ISO 8601) */
  createdAt: string;
  items: OrderItem[];
  subtotal: number;
  customer: { name: string; phone: string };
  /** Alamat sudah diformat (beberapa baris) */
  address: string;
  payment: { id: string; label: string };
  note?: string;
  status: OrderStatus;
}
