// npm run estado: avance por sección.
import { inventario, leerIconos, revision, bloqueos } from './lib.mjs';
const h = leerIconos(), rev = Object.values(revision()), blo = bloqueos();
let a = 0, b = 0;
for (const s of inventario) {
  const t = s.iconos.filter(i => !i.bloqueado), n = t.filter(i => h.has(i.nombre)).length, m = s.iconos.length - t.length, d = t.filter(i => blo[i.nombre]).length;
  a += n; b += t.length;
  if (t.length) console.log(`${s.id.padEnd(14)}${String(n).padStart(4)}/${String(t.length).padEnd(4)} ${'█'.repeat(Math.floor(n / t.length * 20)).padEnd(20, '·')}${m ? `  ${m} marcas excluidas` : ''}${d ? `  ${d} bloqueados` : ''}`);
  else console.log(`${s.id.padEnd(14)}excluida (${m} marcas)`);
}
console.log(`\nTotal ${a}/${b} · por corregir ${rev.filter(r => r.estado === 'corregir').length} · corregidos sin revisar ${rev.filter(r => r.estado === 'corregido').length} · aprobados ${rev.filter(r => r.estado === 'aprobado').length}`);
