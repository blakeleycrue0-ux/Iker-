# Integración futura con Shopify (Storefront API)

Nada de esto está activo. No se ha tocado la tienda actual.

## Qué hay preparado
`src/commerce/shopify.ts` implementa la interfaz `Commerce`: lee precios y variantes (`products`) y crea el carrito (`cartCreate`), que devuelve el `checkoutUrl` de Shopify. **No se ha probado contra ninguna tienda.** Revisa la versión de API de la URL antes de usarlo.

## Pasos
1. En Shopify, crea los productos con estos *handles*: `pack-completo`, `accesorios`, `perfumes`, `relojes`, `ropa-y-zapatillas`, `tecnologia` (y `vapers` en **borrador**).
2. Crea un canal Headless y copia el token **público** de Storefront. Nunca uses un token de Admin API en el navegador.
3. Variables en `.env.local` (no se sube a git):

       VITE_SHOPIFY_DOMAIN=tu-tienda.myshopify.com
       VITE_SHOPIFY_STOREFRONT_TOKEN=token_publico

4. En `CartDrawer`, sustituye el aviso de «Finalizar compra» por:

       const shop = createShopifyCommerce(import.meta.env.VITE_SHOPIFY_DOMAIN, import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN);
       window.location.assign(await shop.createCheckout(lines.map(({ id, quantity }) => ({ id, quantity }))));

   con estado de carga y mensaje de error.
5. Carga los precios desde Shopify al iniciar (`listProducts`) para que no diverjan de los de la web.
6. Entrega del contenido digital: configurar una app de descargas digitales o un correo automático.
7. Cambia los textos que dicen «demostración» (carrito, menú, pie, preguntas, pasos).

## Antes de publicar
Completar `docs/PENDIENTES.md`, probar un pedido real de prueba y configurar redirecciones desde las URL antiguas (`/products/...`).
