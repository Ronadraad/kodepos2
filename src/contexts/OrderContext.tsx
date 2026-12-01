import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Order, OrderItem } from '../types/order';

const ORDERS_KEY = 'rd-orders';
const MAX_ORDERS = 100;

function isItem(x: unknown): x is OrderItem {
  const i = x as OrderItem;
  return !!i && typeof i.productId === 'string' && typeof i.name === 'string' && typeof i.color === 'string' &&
    typeof i.qty === 'number' && typeof i.price === 'number' && typeof i.image === 'string';
}

function isOrder(x: unknown): x is Order {
  const o = x as Order;
  return !!o && typeof o.number === 'string' && typeof o.createdAt === 'string' && Array.isArray(o.items) &&
    o.items.every(isItem) && typeof o.subtotal === 'number' && !!o.customer && !!o.payment && typeof o.address === 'string';
}

function readOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(isOrder) : [];
  } catch {
    return [];
  }
}

interface OrderContextValue {
  orders: Order[];
  addOrder: (order: Order) => void;
  removeOrder: (number: string) => void;
  getOrder: (number: string) => Order | undefined;
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: {children: React.ReactNode;}) {
  const [orders, setOrders] = useState<Order[]>(readOrders);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      /* penyimpanan penuh / diblokir: abaikan */
    }
  }, [orders]);

  // Selaraskan antar tab browser.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === ORDERS_KEY) setOrders(readOrders());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const addOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev.filter((o) => o.number !== order.number)].slice(0, MAX_ORDERS));
  }, []);

  const removeOrder = useCallback((number: string) => {
    setOrders((prev) => prev.filter((o) => o.number !== number));
  }, []);

  const getOrder = useCallback((number: string) => orders.find((o) => o.number === number), [orders]);

  const value = useMemo(() => ({ orders, addOrder, removeOrder, getOrder }), [orders, addOrder, removeOrder, getOrder]);
  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrders(): OrderContextValue {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrders harus dipakai di dalam OrderProvider');
  return ctx;
}
