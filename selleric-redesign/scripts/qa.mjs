// QA funcional y capturas. Requiere `npm run build` y `npm run preview` en marcha,
// y Playwright disponible (npm i -D playwright, o instalación global).
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright'); } catch { pw = require(`${execSync('npm root -g').toString().trim()}/playwright`); }
const { chromium, devices } = pw;

const BASE = process.env.BASE ?? 'http://localhost:4173';
const SHOTS = new URL('../capturas/', import.meta.url).pathname;
mkdirSync(SHOTS, { recursive: true });

let failed = 0;
const check = (name, ok, extra = '') => { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name} ${ok ? '' : extra}`); };
const browser = await chromium.launch();
const errors = [];
const open = async (opts) => {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  return { ctx, page };
};
const wait = (p, ms = 800) => p.waitForTimeout(ms);

// --- Funcionalidad (escritorio, con animaciones activas) ---
{
  const { ctx, page } = await open({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE);
  await wait(page, 1500);
  await page.getByRole('button', { name: 'Añadir al carrito: Proveedor de relojes' }).click();
  check('badge = 1', (await page.getByTestId('badge').textContent()) === '1');
  await page.getByRole('button', { name: /Abrir carrito/ }).click();
  const drawer = page.getByRole('dialog', { name: /Carrito/ });
  await wait(page);
  await drawer.getByRole('button', { name: 'Añadir una unidad' }).click();
  const subtotal = () => page.getByTestId('subtotal').textContent();
  check('subtotal 2 × 12,95', /25,90/.test(await subtotal()), await subtotal());
  await page.reload(); await wait(page);
  check('carrito persiste', (await page.getByTestId('badge').textContent()) === '2');
  await page.getByRole('button', { name: /Abrir carrito/ }).click(); await wait(page);
  await drawer.getByRole('button', { name: 'Finalizar compra' }).click();
  check('checkout avisa que no es operativo', await drawer.getByText('No se ha realizado ningún cargo').isVisible());
  await drawer.getByRole('button', { name: 'Quitar una unidad' }).click();
  check('bajar cantidad', /12,95/.test(await subtotal()));
  await drawer.getByRole('button', { name: /Eliminar/ }).click(); await wait(page);
  check('eliminar vacía', await drawer.getByText('Todavía no has elegido').isVisible());
  await page.keyboard.press('Escape'); await wait(page);
  check('Escape cierra carrito', (await page.getByRole('dialog').count()) === 0);
  check('scroll desbloqueado', (await page.evaluate(() => document.documentElement.style.overflow)) === '');

  await page.getByRole('button', { name: 'Buscar', exact: true }).click(); await wait(page);
  await page.getByRole('searchbox', { name: 'Buscar categoría' }).fill('zapatillas');
  await page.keyboard.press('Enter'); await wait(page, 1200);
  check('buscador navega', page.url().endsWith('/proveedores/ropa-y-zapatillas'), page.url());
  check('título por ruta', (await page.title()) === 'Proveedor de ropa y zapatillas — Selleric');
  await page.locator('.pdp__buy').getByRole('button').click(); await wait(page);
  check('ficha añade y abre carrito', await drawer.isVisible());
  await page.keyboard.press('Escape'); await wait(page);

  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Proveedores' }).click(); await wait(page, 1200);
  await page.getByRole('button', { name: 'Perfumes', exact: true }).click(); await wait(page);
  check('filtro perfumes', (await page.locator('main .card').count()) === 1);
  await page.getByRole('button', { name: 'Todo', exact: true }).click(); await wait(page);
  check('6 productos públicos (sin borrador)', (await page.locator('main .card').count()) === 6);
  await page.getByRole('searchbox', { name: 'Buscar en el catálogo' }).fill('vapers'); await wait(page);
  check('borrador no buscable', (await page.locator('main .card').count()) === 0);
  await page.goto(`${BASE}/proveedores/vapers`); await wait(page);
  check('borrador no accesible', await page.getByRole('heading', { name: 'Página no encontrada' }).isVisible());
  await page.goto(`${BASE}/proveedores?vista=lista`); await wait(page);
  check('vista lista', (await page.locator('.rows li').count()) === 6);

  await page.goto(`${BASE}/proveedores`); await wait(page);
  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Cómo funciona' }).click(); await wait(page, 1500);
  const top = await page.locator('#como-funciona').evaluate((e) => e.getBoundingClientRect().top);
  check('ancla desde otra página', Math.abs(top) < 120, String(top));

  const q = page.getByRole('button', { name: '¿Cómo recibo la información?' });
  await q.click();
  check('acordeón abre', (await q.getAttribute('aria-expanded')) === 'true');

  await page.goto(BASE); await wait(page);
  const links = await page.$$eval('a[href^="/"]', (as) => [...new Set(as.map((a) => a.getAttribute('href').split('#')[0] || '/'))]);
  for (const href of links) {
    await page.goto(BASE + href); await wait(page, 150);
    check(`enlace ${href}`, (await page.getByRole('heading', { name: 'Página no encontrada' }).count()) === 0 && (await page.locator('h1').count()) === 1);
  }
  await ctx.close();
}

// --- Atrás/adelante con la página desplazada, con animaciones activas ---
for (const [name, opts] of [['escritorio', { viewport: { width: 1440, height: 900 } }], ['móvil', devices['iPhone 13']]]) {
  const { ctx, page } = await open(opts);
  await page.goto(BASE); await wait(page);
  for (let i = 0; i < 3; i++) {
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight)); await wait(page, 700);
    const before = await page.evaluate(() => scrollY);
    await page.locator('footer').getByRole('link', { name: 'Relojes' }).click(); await wait(page, 1200);
    check(`${name}: nueva página arriba (${i + 1})`, (await page.evaluate(() => scrollY)) === 0);
    await page.goBack(); await wait(page, 1500);
    check(`${name}: atrás mantiene la portada (${i + 1})`, (await page.locator('main h1').count()) === 1);
    const after = await page.evaluate(() => scrollY);
    check(`${name}: atrás restaura posición (${i + 1})`, Math.abs(after - before) < 150, `${before} → ${after}`);
    await page.goForward(); await wait(page, 1200);
    await page.goBack(); await wait(page, 1200);
  }
  await ctx.close();
}

// --- Móvil ---
{
  const { ctx, page } = await open({ ...devices['iPhone 13'] });
  await page.goto(BASE); await wait(page, 1500);
  await page.getByRole('button', { name: 'Abrir menú' }).tap(); await wait(page);
  const menu = page.getByRole('dialog', { name: 'Menú' });
  check('menú móvil abre', await menu.isVisible());
  await menu.getByRole('link', { name: 'Pack completo' }).tap(); await wait(page, 1200);
  check('menú navega', page.url().endsWith('/proveedores/pack-completo'));
  check('menú se cierra', (await page.getByRole('dialog').count()) === 0);
  await ctx.close();
}

// --- Sin desbordamiento horizontal ---
for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1920, 2560]) {
  const { ctx, page } = await open({ viewport: { width, height: 800 }, reducedMotion: 'reduce' });
  const bad = [];
  for (const path of ['/', '/proveedores', '/proveedores?vista=lista', '/proveedores/pack-completo', '/legal/privacidad']) {
    await page.goto(BASE + path); await wait(page, 250);
    // html usa overflow-x: clip, así que se miden los elementos, no el scrollWidth
    const over = await page.evaluate(() => [...document.querySelectorAll('main *, header *, footer *')]
      .filter((el) => !el.closest('.ribbon, .chips, .line, .sr-only, .photo, .hero__stage') && el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().right > innerWidth + 1)
      .slice(0, 3).map((el) => el.className.toString() || el.tagName));
    // texto de titulares recortado por su máscara
    const cut = await page.evaluate(() => [...document.querySelectorAll('.line > span, h1, h2')]
      .filter((el) => !el.closest('.sr-only') && el.clientWidth && el.scrollWidth > el.clientWidth + 2).map((el) => el.textContent.trim()).slice(0, 3));
    if (over.length || cut.length) bad.push({ path, over, cut });
  }
  check(`sin desbordes a ${width}px`, !bad.length, JSON.stringify(bad));
  await ctx.close();
}

// --- Los carteles de portada no tapan el texto ---
for (const [width, height] of [[375, 812], [768, 1024], [1024, 768], [1280, 720], [1440, 900], [1920, 1080], [2560, 1440]]) {
  const { ctx, page } = await open({ viewport: { width, height }, reducedMotion: 'reduce' });
  await page.goto(BASE); await wait(page, 500);
  const overlaps = await page.evaluate(() => {
    const text = [...document.querySelectorAll('.hero__title .line, .hero__intro')].map((e) => {
      const range = document.createRange(); range.selectNodeContents(e); return range.getBoundingClientRect();
    });
    const posters = [...document.querySelectorAll('.hero__poster')].map((e) => e.getBoundingClientRect());
    return text.flatMap((a) => posters.filter((b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1)).length;
  });
  check(`portada sin solapes ${width}×${height}`, overlaps === 0, String(overlaps));
  await ctx.close();
}

// --- Capturas ---
for (const [name, opts] of [['escritorio', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }], ['movil', devices['iPhone 13']]]) {
  const { ctx, page } = await open({ ...opts, reducedMotion: 'reduce' });
  for (const [n, path] of [['inicio', '/'], ['catalogo', '/proveedores'], ['producto', '/proveedores/relojes']]) {
    await page.goto(BASE + path); await wait(page, 900);
    await page.screenshot({ path: `${SHOTS}${name}-${n}.png` });
    // carga diferida: recorrer antes de la captura completa
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
    await wait(page, 500);
    await page.screenshot({ path: `${SHOTS}${name}-${n}-completa.jpg`, fullPage: true, quality: 78, scale: 'css' });
  }
  await page.goto(BASE); await wait(page);
  await page.getByRole('button', { name: 'Añadir al carrito: Pack de todos los proveedores' }).first().click();
  await page.getByRole('button', { name: /Abrir carrito/ }).click(); await wait(page);
  await page.screenshot({ path: `${SHOTS}${name}-carrito.png` });
  if (name === 'movil') {
    await page.keyboard.press('Escape'); await wait(page);
    await page.getByRole('button', { name: 'Abrir menú' }).click(); await wait(page);
    await page.screenshot({ path: `${SHOTS}${name}-menu.png` });
  }
  await ctx.close();
}

check('sin errores de consola', !errors.length, JSON.stringify(errors));
await browser.close();
console.log(failed ? `\n${failed} comprobaciones fallidas` : '\nTodo correcto');
process.exit(failed ? 1 : 0);
