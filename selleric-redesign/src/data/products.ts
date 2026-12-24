import type { Product } from '../commerce/types';

/**
 * Catálogo de la demo. Precios facilitados por el propietario.
 * `status: 'draft'` = no visible, no buscable y no comprable en la tienda pública.
 */
export const products: Product[] = [
  {
    id: 'pack', handle: 'pack-completo', ref: '00', status: 'active', group: 'pack',
    title: 'Pack de todos los proveedores', shortTitle: 'Pack completo', price: 2995, photo: 'pack',
    summary: 'Todas las categorías de proveedores en una sola compra.',
    includes: ['Accesorios', 'Perfumes', 'Relojes', 'Ropa y zapatillas', 'Tecnología'],
  },
  {
    id: 'accesorios', handle: 'accesorios', ref: '01', status: 'active', group: 'moda',
    title: 'Proveedor de accesorios', shortTitle: 'Accesorios', price: 1295, photo: 'accesorios',
    summary: 'Bolsos, mochilas, gafas y complementos.',
  },
  {
    id: 'perfumes', handle: 'perfumes', ref: '02', status: 'active', group: 'fragancia',
    title: 'Proveedor de perfumes', shortTitle: 'Perfumes', price: 1495, photo: 'perfumes',
    summary: 'Fragancias para ampliar tu oferta de belleza y cuidado personal.',
  },
  {
    id: 'relojes', handle: 'relojes', ref: '03', status: 'active', group: 'moda',
    title: 'Proveedor de relojes', shortTitle: 'Relojes', price: 1295, photo: 'relojes',
    summary: 'Relojería de pulsera para diario y para regalo.',
  },
  {
    id: 'ropa', handle: 'ropa-y-zapatillas', ref: '04', status: 'active', group: 'moda',
    title: 'Proveedor de ropa y zapatillas', shortTitle: 'Ropa y zapatillas', price: 1495, photo: 'ropa',
    summary: 'Prendas y calzado para un catálogo de moda.',
  },
  {
    id: 'tecnologia', handle: 'tecnologia', ref: '05', status: 'active', group: 'tecnologia',
    title: 'Proveedor de tecnología', shortTitle: 'Tecnología', price: 1295, photo: 'tecnologia',
    summary: 'Audio y accesorios electrónicos.',
  },
  {
    id: 'vapers', handle: 'vapers', ref: '06', status: 'draft', group: 'otros',
    title: 'Proveedor de vapers', shortTitle: 'Vapers', price: 1295, photo: 'vapers',
    summary: 'Borrador: pendiente de verificar su comercialización y cumplimiento legal.',
  },
];
