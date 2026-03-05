import { ImageSourcePropType } from 'react-native';

export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: ImageSourcePropType | string;
  colors: string[];
};

export type ShippingMethod = 'standard' | 'express';

export type User = {
  fullName: string;
  email: string;
};

export type Order = {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  shippingMethod: ShippingMethod;
  discount: number;
  total: number;
  createdAt: string;
};

export type RootStackParamList = {
  Home: undefined;
  ProductDetail: { productId: string };
  Checkout: { productId: string; quantity?: number };
  Register: { redirectProductId?: string } | undefined;
  Login: { redirectProductId?: string } | undefined;
  OrderConfirmed: { orderId: string };
};
