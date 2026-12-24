/**
 * Adaptador de Shopify Storefront API. No está activo en la demo.
 * Ver docs/SHOPIFY.md. Solo admite el token PÚBLICO de Storefront:
 * nunca pongas aquí un token de Admin API.
 */
import type { CartLine, Commerce, Product } from './types';
import { products as local } from '../data/products';

export function createShopifyCommerce(domain: string, publicToken: string): Commerce {
  const api = async <T>(query: string, variables: object = {}): Promise<T> => {
    const res = await fetch(`https://${domain}/api/2026-07/graphql.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': publicToken },
      body: JSON.stringify({ query, variables }),
    });
    const body = await res.json();
    if (!res.ok || body.errors) throw new Error('Shopify Storefront API: petición rechazada');
    return body.data as T;
  };

  type Node = { handle: string; title: string; variants: { nodes: { id: string; price: { amount: string } }[] } };

  return {
    checkoutEnabled: true,
    async listProducts(): Promise<Product[]> {
      const data = await api<{ products: { nodes: Node[] } }>(`{
        products(first: 50) { nodes { handle title variants(first: 1) { nodes { id price { amount } } } } }
      }`);
      // La presentación (foto, texto, orden) vive en local; precio y variante vienen de Shopify.
      return local.flatMap((p) => {
        const remote = data.products.nodes.find((n) => n.handle === p.handle);
        const variant = remote?.variants.nodes[0];
        if (!remote || !variant) return [];
        return [{ ...p, price: Math.round(Number(variant.price.amount) * 100), variantId: variant.id }];
      });
    },
    async createCheckout(lines: CartLine[]) {
      const catalog = await this.listProducts();
      const data = await api<{ cartCreate: { cart: { checkoutUrl: string } | null } }>(
        `mutation($lines: [CartLineInput!]!) { cartCreate(input: { lines: $lines }) { cart { checkoutUrl } userErrors { message } } }`,
        { lines: lines.map((l) => ({ merchandiseId: catalog.find((p) => p.id === l.id)!.variantId, quantity: l.quantity })) },
      );
      if (!data.cartCreate.cart) throw new Error('No se pudo crear el carrito en Shopify');
      return data.cartCreate.cart.checkoutUrl;
    },
  };
}
