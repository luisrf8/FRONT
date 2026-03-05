import { Product } from '../types';
import { PRODUCT_IMAGES } from '../assets';

const PRODUCTS: Product[] = [
  {
    id: 'p2',
    name: 'iPad Pro',
    price: 599.99,
    description: 'Tablet profesional de alto rendimiento',
    image: PRODUCT_IMAGES.p2,
    colors: ['Plata', 'Gris espacial'],
  },
  {
    id: 'p1',
    name: 'Apple Watch',
    price: 98.1,
    description: 'Smartwatch de última generación',
    image: PRODUCT_IMAGES.p1,
    colors: ['Negro', 'Blanco', 'Azul'],
  },
  {
    id: 'p3',
    name: 'Hoodie Blanca',
    price: 35,
    description: 'Sudadera cómoda y moderna',
    image: PRODUCT_IMAGES.p3,
    colors: ['Blanco', 'Negro', 'Gris'],
  },
  {
    id: 'p4',
    name: 'Zapatillas Deportivas',
    price: 79.99,
    description: 'Ideales para running',
    image: PRODUCT_IMAGES.p4,
    colors: ['Blanco', 'Negro', 'Azul'],
  },
];

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(() => resolve(), ms));

export const getProducts = async (): Promise<Product[]> => {
  await delay(350);
  return PRODUCTS;
};

export const getProductById = async (productId: string): Promise<Product> => {
  await delay(250);
  const product = PRODUCTS.find((item) => item.id === productId);
  if (!product) {
    throw new Error('Producto no encontrado');
  }
  return product;
};
