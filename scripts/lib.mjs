// Geometría y lectura de íconos. Archivo protegido: ver AGENTS.md.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import svgpath from 'svgpath';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const en = (...p) => path.join(RAIZ, ...p);
export const leer = (...p) => JSON.parse(fs.readFileSync(en(...p), 'utf8'));
export const TRAZO = 1.6;
export const SOMBRA = 0.16;
export const K = 8 / 15; // inclinación de la diagonal

export const inventario = leer('inventario.json').secciones;
export const reservados = new Map(inventario.flatMap(s => s.iconos.map(i => [i.nombre, { ...i, seccion: s.id }])));

/** Aportes de otras personas: iconos/creados/ no pasa por inventario.json, cada archivo trae su autor y sus etiquetas. */
export const CREADOS = 'creados';
export const creados = (fs.existsSync(en('iconos', CREADOS)) ? fs.readdirSync(en('iconos', CREADOS)) : [])
  .filter(f => f.endsWith('.json') && !f.startsWith('.')).sort().map(f => {
    let d = {}; try { d = leer('iconos', CREADOS, f) ?? {}; } catch { /* leerIconos informa el error */ }
    return { nombre: f.slice(0, -5), etiquetas: Array.isArray(d.etiquetas) ? d.etiquetas : [], autor: d.autor, tambien: Array.isArray(d.tambien) ? d.tambien : undefined };
  });
if (creados.length) inventario.push({ id: CREADOS, original: null, iconos: creados.filter(i => !reservados.has(i.nombre)) });
export const piezas = leer('piezas.json');
export const porNombre = new Map(inventario.flatMap(s => s.iconos.map(i => [i.nombre, { ...i, seccion: s.id }])));

/** Lee iconos/<seccion>/<nombre>.json. Devuelve Map nombre → { ...datos, seccion, archivo }. */
export function leerIconos(errores = []) {
  const mapa = new Map();
  for (const sec of fs.readdirSync(en('iconos'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort())
    for (const f of fs.readdirSync(en('iconos', sec)).filter(f => !f.startsWith('.')).sort()) {
      const archivo = `iconos/${sec}/${f}`;
      if (!f.endsWith('.json')) { errores.push([archivo, 'solo se admiten archivos .json']); continue; }
      try {
        const d = leer(archivo), clave = f.slice(0, -5);
        if (mapa.has(clave)) errores.push([archivo, `nombre repetido en ${mapa.get(clave).archivo}`]);
        mapa.set(clave, { ...d, clave, seccion: sec, archivo });
      } catch (e) { errores.push([archivo, `JSON inválido: ${e.message}`]); }
    }
  return mapa;
}

const unir = (...d) => d.filter(Boolean).join('');
const redondear = d => svgpath(d).round(2).toString();

/** Combina piezas y derivaciones: { contorno, trazos, sombra, x }. */
export function resolver(ic, iconos, vistos = []) {
  if (vistos.includes(ic.clave)) throw new Error(`derivación circular: ${[...vistos, ic.clave].join(' → ')}`);
  let g;
  if (ic.deriva) {
    const de = iconos.get(ic.deriva.de);
    if (!de) throw new Error(`deriva de «${ic.deriva.de}», que no existe`);
    g = resolver(de, iconos, [...vistos, ic.clave]);
    const { giro = 0, espejo } = ic.deriva;
    const t = d => {
      if (!d) return d;
      let p = svgpath(d);
      if (espejo === 'x') p = p.matrix([-1, 0, 0, 1, 24, 0]);
      if (espejo === 'y') p = p.matrix([1, 0, 0, -1, 0, 24]);
      if (giro) p = p.rotate(giro, 12, 12);
      return p.round(2).toString();
    };
    g = { contorno: t(g.contorno), trazos: t(g.trazos), sombra: t(g.sombra), x: g.x };
  } else {
    g = { contorno: '', trazos: '', sombra: '', x: 12 };
    for (const n of ic.piezas ?? []) {
      const p = piezas[n];
      if (!p) throw new Error(`la pieza «${n}» no existe en piezas.json`);
      g.contorno = unir(g.contorno, p.contorno);
      g.trazos = unir(g.trazos, p.trazos);
      g.sombra = unir(g.sombra, p.sombra ?? p.contorno);
      g.x = p.x ?? g.x;
    }
  }
  if (ic.contorno) { g.contorno = unir(g.contorno, ic.contorno); if (ic.sombra === undefined) g.sombra = unir(g.sombra, ic.contorno); }
  if (ic.trazos) g.trazos = unir(g.trazos, ic.trazos);
  if (ic.sombra === false) g.sombra = '';
  else if (ic.sombra) g.sombra = ic.sombra;
  if (ic.x !== undefined) g.x = ic.x;
  return g;
}

/** Convierte un path en polilíneas (arcos y curvas muestreados). */
export function aplanar(d, n = 10) {
  const out = []; let act = null, ini = [0, 0];
  const p = svgpath(d);
  if (p.err) throw new Error(`path inválido: ${p.err}`);
  p.abs().unarc().unshort().iterate((s, _i, x, y) => {
    const c = s[0];
    if (c === 'M') { act = { pts: [[s[1], s[2]]], cerrado: false }; out.push(act); ini = [s[1], s[2]]; return; }
    if (c === 'Z' || c === 'z') { act.cerrado = true; act = { pts: [ini], cerrado: false }; out.push(act); return; }
    if (c === 'L') act.pts.push([s[1], s[2]]);
    else if (c === 'H') act.pts.push([s[1], y]);
    else if (c === 'V') act.pts.push([x, s[1]]);
    else for (let i = 1; i <= n; i++) {
      const t = i / n, u = 1 - t;
      act.pts.push(c === 'C'
        ? [0, 1].map(k => u ** 3 * [x, y][k] + 3 * u * u * t * s[1 + k] + 3 * u * t * t * s[3 + k] + t ** 3 * s[5 + k])
        : [0, 1].map(k => u * u * [x, y][k] + 2 * u * t * s[1 + k] + t * t * s[3 + k]));
    }
  });
  return out.filter(l => l.pts.length > 1);
}

export function caja(d) {
  const p = aplanar(d).flatMap(l => l.pts), xs = p.map(a => a[0]), ys = p.map(a => a[1]);
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
}

/** Recorta la forma por la diagonal: queda la mitad derecha, sin clipPath ni ids. */
export function recortarSombra(d, x) {
  if (!d) return '';
  const f = ([px, py]) => px - (x + (12 - py) * K);
  const r = v => String(+v.toFixed(2));
  let s = '';
  for (const { pts } of aplanar(d)) {
    const q = [];
    pts.forEach((b, i) => {
      const a = pts[(i || pts.length) - 1], fa = f(a), fb = f(b);
      if (fa >= 0 !== fb >= 0) { const t = fa / (fa - fb); q.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); }
      if (fb >= 0) q.push(b);
    });
    if (q.length > 2) s += 'M' + q.map(p => p.map(r).join(' ')).join('L') + 'z';
  }
  return s;
}

/** Trazos finales de un ícono: { linea, sombra }. */
export function componer(ic, iconos) {
  if (ic.relleno) return { linea: redondear(ic.relleno), sombra: '', g: { contorno: '', trazos: '', sombra: '', x: 12 }, relleno: true };
  const g = resolver(ic, iconos);
  const linea = redondear(unir(g.contorno, g.trazos));
  return { linea, sombra: recortarSombra(g.sombra, g.x), g, grosor: ic.grosor, fondo: ic.fondo && redondear(ic.fondo) };
}

export function svg({ linea, sombra, grosor = TRAZO, fondo, relleno }, { tam = 24, color = 'currentColor', op = SOMBRA, interior = false } = {}) {
  const c = (fondo ? `<path d="${fondo}" fill="${color}" stroke="none" opacity="${SOMBRA}"/>` : '') + (sombra && op ? `<path d="${sombra}" fill="${color}" stroke="none" opacity="${op}"/>` : '') + `<path d="${linea}"${relleno ? ` fill="${color}" stroke="none"` : ''}/>`;
  const a = `fill="none" stroke="${color}" stroke-width="${grosor}" stroke-linecap="round" stroke-linejoin="round"`;
  return interior ? `<g ${a}>${c}</g>` : `<svg xmlns="http://www.w3.org/2000/svg" width="${tam}" height="${tam}" viewBox="0 0 24 24" ${a}>${c}</svg>`;
}

export const revision = () => fs.existsSync(en('revision/revision.json')) ? leer('revision/revision.json') : {};
export const bloqueos = () => fs.existsSync(en('revision/bloqueados.json')) ? leer('revision/bloqueados.json') : {};

/** Archivos que el agente que dibuja no debe tocar. */
export const protegidos = () => ['inventario.json', 'package.json', 'AGENTS.md', 'PLAN.md', 'GUIA_ESTILO.md',
  ...fs.readdirSync(en('scripts')).filter(f => f.endsWith('.mjs')).sort().map(f => `scripts/${f}`),
  ...fs.readdirSync(en('iconos/productos')).filter(f => f.endsWith('.json')).sort().map(f => `iconos/productos/${f}`)];
export const huella = f => createHash('sha256').update(fs.readFileSync(en(f))).digest('hex');
