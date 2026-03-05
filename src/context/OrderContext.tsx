import React, { createContext, useContext, useMemo, useState } from 'react';
import { Order } from '../types';

type OrderContextValue = {
  orders: Order[];
  addOrder: (order: Order) => void;
};

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

export const OrderProvider = ({ children }: { children: React.ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  const value = useMemo<OrderContextValue>(
    () => ({
      orders,
      addOrder: (order) => setOrders((prev) => [order, ...prev]),
    }),
    [orders],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders debe usarse dentro de OrderProvider');
  }
  return context;
};
