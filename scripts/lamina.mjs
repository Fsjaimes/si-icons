// npm run lamina -- nombre1 nombre2 | seccion | piezas → laminas/<...>.png para mirar el resultado
import fs from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import { leerIconos, componer, svg, en, piezas } from './lib.mjs';
const args = process.argv.slice(2);
if (!args.length) { console.error('Indica nombres de íconos, una sección o «piezas».'); process.exit(1); }
const iconos = leerIconos(); let lista = [];
if (args[0] === 'piezas') {
  const b = Object.keys(piezas).filter(p => !p.startsWith('mod-')), a = b.filter(p => /abiert/.test(p));
  lista = b.map(p => ({ clave: p, piezas: [p] }));
  Object.keys(piezas).filter(p => p.startsWith('mod-')).forEach((m, i) => lista.push({ clave: `${a[i % a.length]} ${m}`, piezas: [a[i % a.length], m] }));
} else for (const x of args) {
  const s = [...iconos.values()].filter(i => i.seccion === x);
  if (s.length) lista.push(...s); else if (iconos.has(x)) lista.push(iconos.get(x)); else console.error(`no existe: ${x}`);
}
if (!lista.length) process.exit(1);
fs.mkdirSync(en('laminas'), { recursive: true });
const COL = 6, W = 190, H = 176, MAX = 48;
for (let p = 0; p * MAX < lista.length; p++) {
  const l = lista.slice(p * MAX, (p + 1) * MAX), alto = Math.ceil(l.length / COL) * H;
  const celdas = l.map((ic, i) => {
    let g; try { g = componer(ic, iconos); } catch (e) { return `<text x="${i % COL * W + 10}" y="${Math.floor(i / COL) * H + 90}" font-size="11" fill="#c00">${ic.clave}: error</text>`; }
    const X = i % COL * W, Y = Math.floor(i / COL) * H;
    return `<rect x="${X + 4}" y="${Y + 4}" width="${W - 8}" height="${H - 8}" rx="8" fill="#fff"/>`
      + `<g transform="translate(${X + 14} ${Y + 14}) scale(4.8)">${svg(g, { color: '#111', interior: true })}</g>`
      + `<g transform="translate(${X + 146} ${Y + 40}) scale(1)">${svg(g, { color: '#111', interior: true })}</g>`
      + `<g transform="translate(${X + 148} ${Y + 84}) scale(.8333)">${svg(g, { color: '#6b7280', interior: true })}</g>`
      + `<text x="${X + W / 2}" y="${Y + H - 18}" font-size="12.5" text-anchor="middle" fill="#374151" font-family="Helvetica, Arial, Liberation Sans, DejaVu Sans, sans-serif">${ic.clave}</text>`;
  }).join('');
  const f = `laminas/${(args.length === 1 ? args[0] : 'lote').replace(/[^\w-]/g, '')}${p ? `-${p + 1}` : ''}.png`;
  fs.writeFileSync(en(f), new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${COL * W}" height="${alto}"><rect width="100%" height="100%" fill="#e8ebf2"/>${celdas}</svg>`).render().asPng());
  console.log(en(f));
}
