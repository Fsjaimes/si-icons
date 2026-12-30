// npm run build → dist/: svg, css, vue y catálogo
import fs from 'node:fs';
import { leerIconos, componer, svg, en, inventario, porNombre, SOMBRA, TRAZO } from './lib.mjs';
const err = [], iconos = leerIconos(err);
if (err.length) { console.error(err.map(e => e.join(': ')).join('\n')); process.exit(1); }
fs.rmSync(en('dist'), { recursive: true, force: true });
for (const d of ['svg', 'css', 'vue/iconos']) fs.mkdirSync(en('dist', d), { recursive: true });
const pascal = n => 'Si' + n.split('-').map(p => p[0].toUpperCase() + p.slice(1)).join('');
const lista = [...iconos.values()].map(ic => ({ n: ic.clave, s: ic.seccion, c: pascal(ic.clave), t: porNombre.get(ic.clave)?.etiquetas ?? [], a: ic.autor, e: porNombre.get(ic.clave)?.tambien, ...componer(ic, iconos) }));

// SVG y CSS (máscaras: el color sale del texto). `si-x` es solo contorno; `si-x-shade` suma la capa de sombra
const capas = 'var(--si-s,linear-gradient(#0000,#0000)) center/contain no-repeat,var(--si) center/contain no-repeat';
const base = `[class^="si-"],[class*=" si-"]{display:inline-block;width:1em;height:1em;vertical-align:-.125em;background-color:currentColor;-webkit-mask:${capas};mask:${capas}}\n`;
const url = s => `url("data:image/svg+xml,${s.replace(/"/g, "'").replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E')}")`;
const capaSombra = i => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${i.sombra}" opacity="${SOMBRA}"/></svg>`;
const regla = i => `.si-${i.n},.si-${i.n}-shade{--si:${url(svg(i, { color: '#000', op: 0 }))}}\n` + (i.sombra ? `.si-${i.n}-shade{--si-s:${url(capaSombra(i))}}\n` : '');
const choque = lista.find(i => i.n.endsWith('-shade'));
if (choque) { console.error(`«${choque.n}» choca con las clases -shade`); process.exit(1); }
for (const i of lista) fs.writeFileSync(en('dist/svg', `${i.n}.svg`), svg(i) + '\n');
fs.writeFileSync(en('dist/css/iconos.css'), base + lista.map(regla).join(''));
for (const s of inventario) { const l = lista.filter(i => i.s === s.id || i.e?.includes(s.id)); if (l.length) fs.writeFileSync(en('dist/css', `${s.id}.css`), base + l.map(regla).join('')); }

// Vue 3: un módulo por ícono para que solo se empaquete lo que se importa
fs.writeFileSync(en('dist/vue/crear.js'), `import { h } from 'vue';
const props = { size: { type: [Number, String], default: 24 }, strokeWidth: { type: [Number, String], default: ${TRAZO} }, shade: { type: [Number, Boolean], default: false }, title: String };
export function crear(nombre, linea, sombra, grosor, fondo, relleno) {
  const C = p => {
    const op = p.shade === true ? ${SOMBRA} : Number(p.shade);
    return h('svg', { xmlns: 'http://www.w3.org/2000/svg', width: p.size, height: p.size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': p.strokeWidth, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(p.title ? { role: 'img', 'aria-label': p.title } : { 'aria-hidden': 'true' }) },
      [p.title ? h('title', p.title) : null, fondo ? h('path', { d: fondo, fill: 'currentColor', stroke: 'none', opacity: ${SOMBRA} }) : null, sombra && op ? h('path', { d: sombra, fill: 'currentColor', stroke: 'none', opacity: op }) : null, h('path', relleno ? { d: linea, fill: 'currentColor', stroke: 'none' } : { d: linea })]);
  };
  C.props = grosor ? { ...props, strokeWidth: { ...props.strokeWidth, default: grosor } } : props;
  C.displayName = nombre;
  return C;
}
`);
for (const i of lista) fs.writeFileSync(en('dist/vue/iconos', `${i.n}.js`), `import { crear } from '../crear.js';\nexport default /*#__PURE__*/ crear('${i.c}', '${i.linea}', '${i.sombra}'${i.grosor || i.fondo ? `, ${i.grosor ?? TRAZO}` : ''}${i.fondo ? `, '${i.fondo}'` : ''}${i.relleno ? ', 0, 0, 1' : ''});\n`);
const exp = lista.map(i => `export { default as ${i.c} } from './iconos/${i.n}.js';\n`).join('');
fs.writeFileSync(en('dist/vue/index.js'), exp);
fs.writeFileSync(en('dist/vue/all.js'), `import { h } from 'vue';\n${lista.map(i => `import ${i.c} from './iconos/${i.n}.js';\n`).join('')}export const icons = { ${lista.map(i => `'${i.n}': ${i.c}`).join(', ')} };
export const Icon = (p, { attrs }) => icons[p.name] ? h(icons[p.name], attrs) : null;
Icon.props = { name: { type: String, required: true } };
Icon.inheritAttrs = false;
`);
const tipos = `import type { FunctionalComponent } from 'vue';
export interface IconProps { size?: number | string; strokeWidth?: number | string; shade?: number | boolean; title?: string }
`;
fs.writeFileSync(en('dist/vue/index.d.ts'), tipos + lista.map(i => `export declare const ${i.c}: FunctionalComponent<IconProps>;\n`).join(''));
fs.writeFileSync(en('dist/vue/all.d.ts'), tipos + `export type IconName = ${lista.map(i => `'${i.n}'`).join(' | ')};
export declare const icons: Record<IconName, FunctionalComponent<IconProps>>;
export declare const Icon: FunctionalComponent<IconProps & { name: IconName }>;
`);

// Catálogo
const datos = JSON.stringify(lista.map(({ n, s, c, t, a, e, grosor: g, fondo: f, relleno: r, linea, sombra }) => ({ n, s, c, t, a, e, g, f, r, l: linea, o: sombra }))).replace(/</g, '\\u003c');
const secs = JSON.stringify(inventario.filter(s => lista.some(i => i.s === s.id)).map(s => [s.id, s.original ?? 'Productos y módulos propios']));
// Ícono de la pestaña: el avatar encuadrado en la cabeza, con trazo más grueso y disco blanco para que se lea a 16 px
const av = lista.find(i => i.n === 'fsjaimes'), disco = '<circle cx="12.6" cy="8.8" r="8"';
const pestana = av ? `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="4.6 .8 16 16"><clipPath id="c">${disco}/></clipPath>${disco} fill="#fff"/><g clip-path="url(#c)"><path d="${av.fondo}${av.sombra}" fill="#c9ced0"/><path d="${av.linea}" fill="none" stroke="#000" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`).toString('base64')}">` : '';
fs.writeFileSync(en('dist/catalogo.html'), fs.readFileSync(en('scripts/catalogo.plantilla.html'), 'utf8').replace('<!--PESTANA-->', () => pestana).replace('/*DATOS*/[]', () => datos).replace('/*SECCIONES*/[]', () => secs));
console.log(`dist/ listo: ${lista.length} íconos`);
