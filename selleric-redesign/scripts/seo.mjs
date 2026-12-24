// Tras `vite build`: un HTML por ruta con título y descripción propios.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const base = readFileSync('dist/index.html', 'utf8');
const routes = [
  ['proveedores', 'Proveedores', 'Catálogo de proveedores por categoría para negocios de reventa.'],
  ['proveedores/pack-completo', 'Pack de todos los proveedores', 'Todas las categorías de proveedores en una sola compra. 29,95 €.'],
  ['proveedores/accesorios', 'Proveedor de accesorios', 'Acceso al proveedor de accesorios. 12,95 €.'],
  ['proveedores/perfumes', 'Proveedor de perfumes', 'Acceso al proveedor de perfumes. 14,95 €.'],
  ['proveedores/relojes', 'Proveedor de relojes', 'Acceso al proveedor de relojes. 12,95 €.'],
  ['proveedores/ropa-y-zapatillas', 'Proveedor de ropa y zapatillas', 'Acceso al proveedor de ropa y zapatillas. 14,95 €.'],
  ['proveedores/tecnologia', 'Proveedor de tecnología', 'Acceso al proveedor de tecnología. 12,95 €.'],
  ['legal/aviso-legal', 'Aviso legal', 'Aviso legal de Selleric.'],
  ['legal/privacidad', 'Política de privacidad', 'Privacidad en Selleric.'],
  ['legal/terminos', 'Términos del servicio', 'Términos del servicio de Selleric.'],
  ['legal/reembolsos', 'Política de reembolsos', 'Reembolsos en Selleric.'],
];
for (const [path, title, description] of routes) {
  const full = `${title} — Selleric`;
  const html = base
    .replace(/<title>.*?<\/title>/, `<title>${full}</title>`)
    .replace(/(name="description" content=")[^"]*/, `$1${description}`)
    .replace(/(property="og:title" content=")[^"]*/, `$1${full}`)
    .replace(/(property="og:description" content=")[^"]*/, `$1${description}`);
  mkdirSync(`dist/${path}`, { recursive: true });
  writeFileSync(`dist/${path}/index.html`, html);
}
console.log(`SEO: ${routes.length} rutas generadas`);
