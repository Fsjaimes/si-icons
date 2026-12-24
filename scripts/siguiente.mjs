// npm run siguiente [-- cantidad]: qué toca hacer ahora. Se calcula a partir de los archivos, no de una lista manual.
import { inventario, leerIconos, revision, bloqueos } from './lib.mjs';
const n = Number(process.argv[2]) || 12;
const hechos = leerIconos(), rev = revision(), blo = bloqueos();
const corregir = Object.entries(rev).filter(([k, r]) => r.estado === 'corregir' && !blo[k]);
if (corregir.length) {
  console.log(`CORRECCIONES pendientes: ${corregir.length}. Haz estas primero:\n`);
  for (const [k, r] of corregir.slice(0, n)) console.log(`- ${k} (${hechos.get(k)?.archivo ?? 'sin archivo'}): ${r.nota}`);
  console.log('\nAl corregir cada una, cambia su «estado» a "corregido" en revision/revision.json.');
} else {
  const sec = inventario.find(s => s.iconos.some(i => !i.bloqueado && !hechos.has(i.nombre) && !blo[i.nombre]));
  if (!sec) console.log('TERMINADO: no quedan íconos por dibujar ni corregir.');
  else {
    const p = sec.iconos.filter(i => !i.bloqueado && !hechos.has(i.nombre) && !blo[i.nombre]);
    console.log(`Sección «${sec.id}» (${sec.original}): faltan ${p.length}. Lote de ${Math.min(n, p.length)}:\n`);
    for (const i of p.slice(0, n)) console.log(`- iconos/${sec.id}/${i.nombre}.json${i.etiquetas ? `   (${i.etiquetas.join(', ')})` : ''}`);
    console.log(`\nLuego: npm run validar -- ${sec.id}\n       npm run lamina -- ${p.slice(0, n).map(i => i.nombre).join(' ')}`);
  }
}
