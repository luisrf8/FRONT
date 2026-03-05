import { Order, ShippingMethod } from '../types';
import { api, hasRemoteApi } from './api';

type CreateOrderPayload = {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  shippingMethod: ShippingMethod;
  discount: number;
  total: number;
};

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(() => resolve(), ms));

const createOrderId = () => `ORD-${Math.floor(100000 + Math.random() * 900000)}`;

export const createOrder = async (payload: CreateOrderPayload): Promise<Order> => {
  if (hasRemoteApi) {
    const response = await api.post<Order>('/orders', payload);
    return response.data;
  }

  await delay(650);
  return {
    id: createOrderId(),
    createdAt: new Date().toISOString(),
    ...payload,
  };
};
