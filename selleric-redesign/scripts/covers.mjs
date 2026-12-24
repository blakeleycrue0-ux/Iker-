// Monta las portadas de categoría en public/covers con los recortes de assets/recortes.
// Requiere Playwright. Uso: node scripts/covers.mjs
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright'); } catch { pw = require(`${execSync('npm root -g').toString().trim()}/playwright`); }

// x: centro; h: alto; y: apoyo (suelo en 1340); en orden de atrás hacia delante
const covers = {
  pack: { title: ['TODOS LOS', 'PROVEEDORES'], items: [
    { img: 'caja', x: 930, h: 640, y: 1310 }, { img: 'caja', x: 580, h: 430, y: 1360, flip: true }] },
  accesorios: { title: ['ACCESORIOS'], items: [
    { img: 'bolso', x: 660, h: 620, y: 1330 }, { img: 'gafas', x: 1140, h: 290, y: 1370 }] },
  perfumes: { title: ['PERFUMES'], items: [{ img: 'perfume', x: 800, h: 850, y: 1340 }] },
  relojes: { title: ['RELOJES'], items: [{ img: 'reloj', x: 800, h: 900, y: 1350 }] },
  ropa: { title: ['ZAPAS Y ROPA'], items: [
    { img: 'chaqueta', x: 880, h: 700, y: 1250 }, { img: 'zapatilla', x: 500, h: 470, y: 1390 }] },
  tecnologia: { title: ['TECNOLOGÍA'], items: [{ img: 'auriculares', x: 800, h: 720, y: 1340 }] },
};

const b64 = (path) => readFileSync(path).toString('base64');
const font = b64('node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2');
mkdirSync('public/covers', { recursive: true });
const browser = await pw.chromium.launch();
const page = await browser.newPage();
await page.setContent(`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${font});font-weight:100 900;font-stretch:62% 125%}</style>`);

for (const [name, cover] of Object.entries(covers)) {
  const items = cover.items.map((i) => ({ ...i, data: b64(`assets/recortes/${i.img}.webp`) }));
  const out = await page.evaluate(async ({ title, items }) => {
    await document.fonts.load('900 100px A');
    const S = 1600;
    const make = (size) => Object.assign(document.createElement('canvas'), { width: size, height: size });
    const canvas = make(S);
    const g = canvas.getContext('2d');
    g.fillStyle = '#050403'; g.fillRect(0, 0, S, S);

    const glow = (x, y, rx, ry, color) => {
      g.save(); g.translate(x, y); g.scale(1, ry / rx);
      const r = g.createRadialGradient(0, 0, 0, 0, 0, rx);
      r.addColorStop(0, color); r.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = r; g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore();
    };
    glow(800, 900, 760, 620, 'rgba(176,126,44,.55)');
    glow(800, 1340, 780, 170, 'rgba(255,196,92,.5)');

    for (const it of items) {
      const img = new Image(); img.src = 'data:image/webp;base64,' + it.data; await img.decode();
      const w = it.h * (img.width / img.height), x = it.x - w / 2, y = it.y - it.h;
      const paint = (ctx, top) => {
        ctx.save();
        if (it.flip) { ctx.translate(it.x * 2, 0); ctx.scale(-1, 1); }
        ctx.drawImage(img, x, top, w, it.h); ctx.restore();
      };
      // reflejo en el suelo
      const ref = make(S), r = ref.getContext('2d');
      r.translate(0, it.y * 2); r.scale(1, -1); paint(r, y);
      r.setTransform(1, 0, 0, 1, 0, 0); r.globalCompositeOperation = 'destination-in';
      const fade = r.createLinearGradient(0, it.y, 0, it.y + 220);
      fade.addColorStop(0, 'rgba(0,0,0,.34)'); fade.addColorStop(1, 'transparent');
      r.fillStyle = fade; r.fillRect(0, 0, S, S);
      g.drawImage(ref, 0, 0);
      // contraluz cálido para separar el producto negro del fondo
      g.save(); g.shadowColor = 'rgba(255,205,120,.75)'; g.shadowBlur = 34; paint(g, y); g.restore();
      g.save(); g.filter = 'brightness(1.08) contrast(1.05)'; paint(g, y); g.restore();
    }

    // pocas motas de luz, desenfocadas (semilla fija)
    let seed = title.join('').length * 977;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 90; i++) {
      const x = rnd() * S, y = 560 + rnd() * 900;
      if (x > 330 && x < 1270) continue;
      g.filter = `blur(${rnd() * 3}px)`;
      g.fillStyle = `rgba(255,205,110,${0.15 + rnd() * 0.45})`;
      g.beginPath(); g.arc(x, y, 1.5 + rnd() ** 2 * 6, 0, Math.PI * 2); g.fill();
    }
    g.filter = 'none';

    g.textAlign = 'center';
    let y = title.length > 1 ? 230 : 310;
    for (const [i, line] of title.entries()) {
      let size = title.length > 1 && i === 0 ? 130 : 250;
      const set = () => { g.font = `900 ${size}px A`; g.fontStretch = 'condensed'; };
      set(); while (g.measureText(line).width > S * 0.88) { size -= 4; set(); }
      if (i) y += size * 1.02;
      const gold = g.createLinearGradient(0, y - size * 0.75, 0, y);
      gold.addColorStop(0, '#fbe9ad'); gold.addColorStop(0.55, '#d6a63f'); gold.addColorStop(1, '#f1cf72');
      g.fillStyle = '#4a300a'; g.fillText(line, 800, y + 8);
      g.fillStyle = gold; g.fillText(line, 800, y);
    }
    const rule = g.createLinearGradient(160, 0, 1440, 0);
    rule.addColorStop(0, 'transparent'); rule.addColorStop(0.5, '#f4d37c'); rule.addColorStop(1, 'transparent');
    g.fillStyle = rule; g.fillRect(160, y + 42, 1280, 6);

    return [800, 1600].map((size) => {
      const o = make(size), x = o.getContext('2d');
      x.imageSmoothingQuality = 'high'; x.drawImage(canvas, 0, 0, size, size);
      return [size, o.toDataURL('image/webp', 0.86).split(',')[1]];
    });
  }, { title: cover.title, items });
  for (const [size, data] of out) writeFileSync(`public/covers/${name}-${size}.webp`, Buffer.from(data, 'base64'));
  console.log('portada', name);
}
await browser.close();
