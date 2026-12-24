# Instrucciones para agentes

**¿Te pidieron crear un ícono nuevo para la librería?** Sigue [.claude/skills/crear-icono/SKILL.md](.claude/skills/crear-icono/SKILL.md),
sea cual sea tu herramienta. Ahí solo creas archivos en `iconos/creados/`, y valen también las reglas 1, 2, 3, 6 y 7 de abajo.

Lo que sigue es para el agente que completa los íconos del inventario.

Tu trabajo: dibujar los íconos pendientes de esta librería con su estilo propio.
Lee, en este orden, [PLAN.md](PLAN.md) (qué hacer en cada vuelta) y [GUIA_ESTILO.md](GUIA_ESTILO.md) (cómo se dibuja).

## Reglas que no se negocian

1. **Dibujos originales.** No abras, descargues, copies, traces ni conviertas los SVG, la fuente o el paquete de
   Remix Icon ni de otra librería (Lucide, Tabler, Material, Boxicons, Phosphor…), y no reproduzcas sus paths de
   memoria. La licencia de Remix Icon (v1.0, sección 3.2) prohíbe usar sus íconos para crear otra librería, aunque se modifiquen.
   De la página de referencia solo se tomó la **lista de nombres**, que ya está en `inventario.json`: no necesitas visitarla.
2. **Sin marcas.** Lo que tiene `"bloqueado": "marca"` en el inventario no se dibuja.
3. **Archivos protegidos.** No modifiques `inventario.json`, `package.json`, `AGENTS.md`, `PLAN.md`, `GUIA_ESTILO.md`,
   `scripts/` ni `iconos/productos/`. `npm run validar` lo detecta. Si crees que una regla está mal, anótalo en `revision/notas.md`
   y sigue con otro ícono; no la cambies ni la esquives.
4. **Solo creas o editas:** `iconos/<seccion>/*.json`, `piezas.json` (añadir piezas; no cambiar las existentes),
   `revision/bloqueados.json`, `revision/notas.md` y el campo `estado` de `revision/revision.json`.
5. **Sin git ni publicación.** No hagas commit, push ni `npm publish`. No instales dependencias nuevas.
6. **Mira lo que dibujas.** Un ícono no está hecho hasta que lo viste en la lámina. Que `validar` pase no basta.
7. **No generes en masa.** Nada de scripts que rellenen íconos con formas genéricas para completar el conteo.
