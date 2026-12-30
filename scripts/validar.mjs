// npm run validar                → todos los íconos
// npm run validar -- a b seccion → solo muestra esos nombres o secciones
import fs from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import { inventario, leerIconos, componer, caja, aplanar, porNombre, reservados, creados, CREADOS, svg, en, leer, protegidos, huella } from './lib.mjs';

const filtro = process.argv.slice(2);
const errores = [], avisos = [], ideas = new Map(), mapas = [];
const iconos = leerIconos(errores);
const CAMPOS = new Set(['nombre', 'idea', 'contorno', 'trazos', 'sombra', 'x', 'piezas', 'deriva', 'sin_sombra', 'relleno', 'clave', 'seccion', 'archivo']);
const PEQUENOS = /(^|-)(s|mini|drop|more|separator|subtract|divide|asterisk|single|double|quotes)(-|$)/;

const CAMPOS_CREADOS = new Set([...CAMPOS, 'autor', 'etiquetas', 'tambien', 'grosor', 'fondo']);

// Los nombres de los aportes no chocan con los de la librería ni entre sí
const clase = n => n.replace(/-/g, '');
const usados = new Map([...reservados.keys()].map(n => [clase(n), n]));
for (const { nombre } of creados) {
  const f = `iconos/${CREADOS}/${nombre}.json`, r = reservados.get(nombre);
  if (r) errores.push([f, r.bloqueado ? 'es el nombre de una marca: no se admite' : `«${nombre}» ya existe en la sección ${r.seccion}: usa otro nombre`]);
  else if (usados.has(clase(nombre))) errores.push([f, `se confunde con «${usados.get(clase(nombre))}»: usa otro nombre`]);
  else usados.set(clase(nombre), nombre);
  if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(nombre) || nombre.length > 40) errores.push([f, 'el nombre va en inglés, en minúsculas y con guiones (máximo 40 caracteres)']);
  if (nombre.endsWith('-shade')) errores.push([f, 'el nombre no puede terminar en -shade']);
}

for (const i of [...reservados.values(), ...creados.map(c => ({ ...c, seccion: CREADOS }))]) for (const s of i.tambien ?? []) if (s === i.seccion || !inventario.some(x => x.id === s)) errores.push([i.seccion === CREADOS ? `iconos/${CREADOS}/${i.nombre}.json` : 'inventario.json', `«${i.nombre}»: «tambien» apunta a una sección que no sirve (${s})`]);

for (const ic of iconos.values()) {
  const E = m => errores.push([ic.archivo, m]), A = m => avisos.push([ic.archivo, m]);
  const inv = porNombre.get(ic.clave);
  if (!inv) { E('no está en inventario.json'); continue; }
  if (inv.seccion !== ic.seccion) E(`va en iconos/${inv.seccion}/`);
  if (inv.bloqueado) E('está bloqueado por ser una marca: no se dibuja');
  if (ic.nombre !== ic.clave) E('«nombre» no coincide con el archivo');
  const propio = ic.seccion === CREADOS;
  for (const c of Object.keys(ic)) if (!(propio ? CAMPOS_CREADOS : CAMPOS).has(c)) E(`campo desconocido «${c}»`);
  if (propio) {
    if (ic.grosor !== undefined && !(ic.grosor >= 0.5 && ic.grosor <= 1.6)) E('«grosor»: un número entre 0.5 y 1.6');
    if ((ic.grosor !== undefined || ic.fondo !== undefined) && ic.autor !== 'Fsjaimes') E('«grosor» y «fondo» son una excepción de fsjaimes-inc');
    if (typeof ic.autor !== 'string' || !/^[A-Za-z0-9](-?[A-Za-z0-9]){0,38}$/.test(ic.autor)) E('falta «autor»: el usuario de GitHub de quien lo dibujó');
    if (!Array.isArray(ic.etiquetas) || ic.etiquetas.length < 2 || ic.etiquetas.length > 8 || ic.etiquetas.some(t => typeof t !== 'string' || !/^[\p{L}\p{N}][\p{L}\p{N} -]{1,29}$/u.test(t))) E('«etiquetas»: de 2 a 8 palabras de búsqueda, solo letras, números y espacios');
  }
  if (typeof ic.idea !== 'string' || ic.idea.trim().length < 12) E('falta «idea» (qué se dibuja, 12 caracteres o más)');
  else {
    const k = ic.idea.trim().toLowerCase();
    if (ideas.has(k)) E(`misma idea que ${ideas.get(k)}: cada ícono necesita un concepto distinto`);
    ideas.set(k, ic.clave);
  }
  if (ic.deriva && (ic.contorno || ic.trazos || ic.piezas)) E('«deriva» no se combina con contorno, trazos ni piezas');
  if (ic.deriva && (![undefined, 90, 180, 270].includes(ic.deriva.giro) || ![undefined, 'x', 'y'].includes(ic.deriva.espejo))) E('«deriva»: giro 90/180/270, espejo x/y');
  if (ic.relleno && ic.seccion !== 'productos') E('«relleno» solo se admite en logos de productos');
  if (ic.relleno && (ic.contorno || ic.trazos || ic.piezas || ic.deriva || ic.sombra)) E('«relleno» no se combina con otras formas');
  try {
    for (const c of ['contorno', 'trazos', 'sombra', 'fondo', 'relleno']) if (ic[c]) {
      if (typeof ic[c] !== 'string') { E(`«${c}» debe ser texto`); continue; }
      if (!/^[MLHVCSQTAZmlhvcsqtaz0-9\s.,+-]+$/.test(ic[c])) E(`«${c}» tiene caracteres que no son de un path`);
      if (!/^M/.test(ic[c])) E(`«${c}» debe empezar con M mayúscula`);
      if (/\.\d{3,}/.test(ic[c])) E(`«${c}» tiene más de 2 decimales`);
    }
    const r = componer(ic, iconos);
    if (!r.linea) { E('no dibuja nada'); continue; }
    const b = caja(r.linea);
    if (!r.relleno && aplanar(r.linea).some(l => { if (!l.cerrado) return false; const X = l.pts.map(p => p[0]), Y = l.pts.map(p => p[1]), m = Math.max(Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y)); return m > 1.65 && m < 3.1; })) A('tiene un aro diminuto: usa un punto macizo (radio 0.5) o radio 1.6 o más');
    if (b.x0 < 1.8 || b.y0 < 1.8 || b.x1 > 22.2 || b.y1 > 22.2) E(`se sale del área 1.8–22.2 (${[b.x0, b.y0, b.x1, b.y1].map(v => v.toFixed(1))})`);
    if (Math.max(b.x1 - b.x0, b.y1 - b.y0) < 13 && !PEQUENOS.test(ic.clave)) A(`se ve pequeño: ${(b.x1 - b.x0).toFixed(1)}×${(b.y1 - b.y0).toFixed(1)}`);
    if (!PEQUENOS.test(ic.clave) && (Math.abs((b.x0 + b.x1) / 2 - 12) > 1.6 || Math.abs((b.y0 + b.y1) / 2 - 12) > 1.6)) A('está descentrado');
    if (r.sombra) {
      const c = caja(r.sombra);
      if ((c.x1 - c.x0) * (c.y1 - c.y0) < 6) A('la sombra casi no se ve: ajusta «x» o «sombra»');
      if (ic.sin_sombra) E('tiene sombra y también «sin_sombra»');
    } else if (!ic.deriva && (typeof ic.sin_sombra !== 'string' || ic.sin_sombra.length < 8)) E('sin sombra visible: ajusta «x»/«sombra», o explica en «sin_sombra» por qué no lleva');
    if (ic.sombra) for (const l of aplanar(ic.sombra)) if (!l.cerrado) E('«sombra» debe ser un contorno cerrado (z)');
    const px = new Resvg(svg(r, { tam: 48, color: '#000', op: 0 }), { font: { loadSystemFonts: false } , fitTo: { mode: 'width', value: 48 } }).render().pixels;
    const bits = new Uint32Array(72); let n = 0;
    for (let i = 0; i < 2304; i++) if (px[i * 4 + 3] > 90) { bits[i >> 5] |= 1 << (i & 31); n++; }
    if (n < 25) E('casi no tiene trazo');
    mapas.push({ ic, bits, n });
  } catch (e) { E(e.message); }
}

const cuenta = v => { v -= v >>> 1 & 0x55555555; v = (v & 0x33333333) + (v >>> 2 & 0x33333333); return Math.imul(v + (v >>> 4) & 0x0f0f0f0f, 0x01010101) >>> 24; };
for (let i = 0; i < mapas.length; i++) for (let j = i + 1; j < mapas.length; j++) {
  const [a, b] = mapas[i].ic.seccion === CREADOS ? [mapas[j], mapas[i]] : [mapas[i], mapas[j]]; // se avisa al aporte
  if (Math.min(a.n, b.n) / Math.max(a.n, b.n) < 0.85) continue;
  let y = 0; for (let k = 0; k < 72; k++) y += cuenta(a.bits[k] & b.bits[k]);
  const iou = y / (a.n + b.n - y);
  if (iou < 0.85) continue;
  const alias = a.ic.deriva?.de === b.ic.clave || b.ic.deriva?.de === a.ic.clave;
  if (alias) continue;
  if (iou >= 0.95) errores.push([b.ic.archivo, `es prácticamente igual a ${a.ic.archivo}`]);
  else avisos.push([b.ic.archivo, `se parece mucho a ${a.ic.archivo} (${Math.round(iou * 100)} %)`]);
}

if (fs.existsSync(en('scripts/huellas.json'))) {
  const h = leer('scripts/huellas.json');
  for (const f of new Set([...protegidos(), ...Object.keys(h)])) if (!fs.existsSync(en(f)) || huella(f) !== h[f]) errores.push([f, 'archivo protegido modificado, añadido o borrado: devuélvelo a su versión original']);
}

const ver = ([f]) => !filtro.length || !f.startsWith('iconos/') || filtro.some(x => f.split('/')[1] === x || f.endsWith(`/${x}.json`));
for (const [f, m] of avisos.filter(ver)) console.log(`aviso  ${f}: ${m}`);
for (const [f, m] of errores.filter(ver)) console.log(`ERROR  ${f}: ${m}`);
console.log(`\n${iconos.size} íconos · ${errores.length} errores · ${avisos.length} avisos (en todo el proyecto)`);
process.exit(errores.length ? 1 : 0);
