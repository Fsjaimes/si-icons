// Revisión automática de un pull request (.github/workflows/revisar.yml). Corre desde main: los archivos
// del aporte se tratan como datos y su código nunca se ejecuta. Los pull request del dueño se prueban completos.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
if (!process.env.CI) { console.error('Solo para GitHub Actions: reemplaza archivos de la carpeta. En tu equipo usa «npm run validar».'); process.exit(1); }
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
const { CABEZA, AUTOR = '', DUENO = '', CUERPO = '' } = process.env;
const git = (...a) => execFileSync('git', a, { maxBuffer: 1 << 26 });
const igual = (a, b) => typeof a === 'string' && a.toLowerCase() === b.toLowerCase();
const autorDe = t => { try { return JSON.parse(t)?.autor; } catch { return undefined; } };
const errores = [], nombres = [], dueno = igual(AUTOR, DUENO);

const base = git('merge-base', 'HEAD', CABEZA).toString().trim();
const partes = git('diff', '--raw', '--no-renames', '--abbrev=40', '-z', base, CABEZA).toString().split('\0').filter(Boolean);
const cambios = [];
for (let i = 0; i < partes.length; i += 2) { const [, modo, , , tipo] = partes[i].split(' '); cambios.push({ modo, tipo, f: partes[i + 1] }); }
const esIcono = f => /^iconos\/creados\/[a-z0-9-]+\.json$/.test(f);
if (!cambios.length) errores.push('El pull request no tiene cambios.');

if (dueno) git('checkout', '--quiet', '--detach', CABEZA);
else {
  if (!/^\s*[-*] \[x\] Acepto las condiciones de CONTRIBUTING\.md/im.test(CUERPO)) errores.push('Falta marcar en la descripción la casilla «Acepto las condiciones de CONTRIBUTING.md».');
  fs.mkdirSync('iconos/creados', { recursive: true });
}
for (const { modo, tipo, f } of cambios) {
  if (esIcono(f) && tipo !== 'D') nombres.push(path.basename(f, '.json'));
  if (dueno) continue;
  if (!esIcono(f)) { errores.push(`\`${f.replace(/[`\r\n]/g, '')}\`: un aporte solo cambia archivos de iconos/creados/, con nombres en minúsculas y guiones.`); continue; }
  if (tipo !== 'D' && modo !== '100644') { errores.push(`\`${f}\`: debe ser un archivo normal.`); continue; }
  if (fs.existsSync(f) && !igual(autorDe(fs.readFileSync(f, 'utf8')), AUTOR)) { errores.push(`\`${f}\`: ya existe y es de otra persona.`); continue; }
  if (tipo === 'D') { fs.rmSync(f, { force: true }); continue; }
  const t = git('show', `${CABEZA}:${f}`);
  if (t.length > 8192) { errores.push(`\`${f}\`: pesa más de 8 KB.`); continue; }
  if (!igual(autorDe(t.toString()), AUTOR)) errores.push(`\`${f}\`: «autor» debe ser quien abre el pull request (${AUTOR}).`);
  fs.writeFileSync(f, t);
}

const correr = (...a) => { const r = spawnSync(process.execPath, a, { encoding: 'utf8' }); return { ok: r.status === 0, t: (r.stdout + r.stderr).trim() }; };
const val = correr('scripts/validar.mjs', ...(nombres.length ? nombres : ['creados']));
if (!val.ok) errores.push('`npm run validar` encontró errores. El detalle está abajo.');
if (nombres.length) console.log(correr('scripts/lamina.mjs', ...nombres, 'homepage', 'invoicing', 'settings', 'user', 'file').t);

const resumen = `## ${errores.length ? 'Hay cosas por corregir' : 'Todo en orden'}\n\n${errores.map(e => `- ${e}`).join('\n')}${errores.length ? '\n\n' : ''}`
  + `${nombres.length ? `Íconos: ${nombres.map(n => `\`${n}\``).join(', ')}. La imagen \`lote.png\` está al final de esta página, en Artifacts.\n\n` : ''}`
  + `\`\`\`text\n${val.t.replace(/```/g, "'''")}\n\`\`\`\n`;
console.log(resumen);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, resumen);
process.exit(errores.length ? 1 : 0);
