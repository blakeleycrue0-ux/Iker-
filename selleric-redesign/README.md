# Selleric — rediseño (demo)

Tienda de demostración. **No cobra ni crea pedidos**: el checkout se activará al conectarla con Shopify.

## Instalación
Requiere Node 22.

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # tipos + build + un HTML con metadatos por ruta
    npm run preview    # http://localhost:4173

## Control de calidad
Con `npm run preview` en marcha, en otra terminal: `npm run qa` (necesita Playwright: `npm i -D playwright && npx playwright install chromium`).
Comprueba carrito, buscador, filtros, enlaces, menú móvil, atrás/adelante, desbordes de 320 a 2560 px y errores de consola. Genera `capturas/`.

## Estructura
    src/data/        productos, fotografías, preguntas, páginas legales
    src/commerce/    tipos, precios, búsqueda y adaptador de Shopify
    src/cart/        carrito (persistencia local, saneado al cargar)
    src/components/  logotipo, cabecera, carrito lateral, tarjetas…
    src/pages/       inicio, catálogo, ficha, legal, 404
    src/styles/      tokens y CSS propio

## Diseño
- Tipografías alojadas en el propio proyecto: Archivo (títulos, eje de anchura) y Geist (texto), ambas con licencia SIL OFL.
- Logotipo dibujado en SVG (`src/components/Wordmark.tsx`): las E son tres barras.
- Tono desenfadado: botones amarillos redondeados, carteles inclinados y cinta de categorías.
- Gris de texto oscurecido a #5C5C59 porque #777777 no alcanza contraste AA sobre el fondo.
- Portadas: imágenes generadas con `node scripts/covers.mjs` (recortes de fotos reales + título dorado).
- Animaciones: GSAP ScrollTrigger (scroll) y Motion (carrito, menú, acordeón). Respetan `prefers-reduced-motion`.

## Borrador de vapers
Está en `src/data/products.ts` con `status: 'draft'`: no se muestra, no se busca y no se puede comprar.
Vista previa solo en desarrollo: `http://localhost:5173/proveedores?borradores=1`.

## Publicación
Es una SPA estática (`dist/`). El hosting debe devolver `index.html` para rutas desconocidas (`public/_redirects` ya lo hace en Netlify).

Más: [integración con Shopify](docs/SHOPIFY.md) · [pendientes](docs/PENDIENTES.md)
