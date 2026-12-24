import { products } from '../data/products';
import type { Product } from './types';

/** Vista previa de borradores, solo en `npm run dev` con ?borradores=1. Nunca comprables. */
export const showDrafts = () => import.meta.env.DEV && new URLSearchParams(window.location.search).get('borradores') === '1';

export const activeProducts = products.filter((p) => p.status === 'active');
export const visibleProducts = (): Product[] => (showDrafts() ? products : activeProducts);
export const findByHandle = (handle?: string) => visibleProducts().find((p) => p.handle === handle);

export const euro = (cents: number) =>
  new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(cents / 100);
