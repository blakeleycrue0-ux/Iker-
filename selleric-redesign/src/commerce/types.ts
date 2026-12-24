import type { PhotoKey } from '../data/photos';

export type Group = 'pack' | 'moda' | 'fragancia' | 'tecnologia' | 'otros';

export interface Product {
  id: string;
  handle: string;
  ref: string;
  status: 'active' | 'draft';
  group: Group;
  title: string;
  shortTitle: string;
  /** céntimos de euro */
  price: number;
  photo: PhotoKey;
  summary: string;
  includes?: string[];
  /** GID de la variante en Shopify, necesario para el checkout real */
  variantId?: string;
}

export interface CartLine { id: string; quantity: number }

export interface Commerce {
  /** false mientras no haya conexión con Shopify */
  readonly checkoutEnabled: boolean;
  listProducts(): Promise<Product[]>;
  createCheckout(lines: CartLine[]): Promise<string>;
}
