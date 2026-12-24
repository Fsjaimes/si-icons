# Plan de trabajo en bucle

**Meta:** 1.008 íconos nuevos en 15 secciones, con el estilo de los 22 ya aprobados (`iconos/productos/`).
**Ampliación (2026-12-24):** se sumaron `vegetacion` (40) y `comida` (60), ya terminadas igual que las 15 secciones originales.
El avance se calcula desde los archivos: no lleves listas aparte. Cada vuelta puede empezar sin recordar la anterior.

## Una vuelta del bucle

1. **`npm run siguiente`** te da el lote: primero correcciones pedidas en la revisión; si no hay, 12 íconos nuevos.
   Si responde `TERMINADO`, ve a «Cierre».
2. **Mira las referencias** si no las tienes en contexto: `npm run lamina -- productos` y `npm run lamina -- piezas`, y abre los PNG.
   Si la sección ya tiene íconos, mira también su lámina para mantener la coherencia.
3. **Decide el concepto antes de dibujar.** Escribe el campo `idea` de los 12 y comprueba que no haya dos iguales.
   Los números (`home-2`, `home-3`…) son **variantes de concepto**, no retoques: casa con chimenea, casa de dos aguas, casa con árbol…
4. **Dibuja** cada `iconos/<seccion>/<nombre>.json`. Reutiliza `piezas` y `deriva` siempre que corresponda.
5. **`npm run validar -- <seccion>`**: 0 errores. Cada aviso se corrige o se justifica en `revision/notas.md`.
6. **`npm run lamina -- <los 12 nombres>`** y **abre la imagen**. Pasa la lista de control de abajo ícono por ícono,
   en grande y en los dos tamaños pequeños. Corrige y repite los pasos 5 y 6 hasta que todos la cumplan.
7. Si un ícono no sale tras **3 intentos**, borra su archivo, añádelo a `revision/bloqueados.json` como
   `"nombre": "motivo concreto"` y continúa.
8. **Al completar una sección**, genera su lámina entera (`npm run lamina -- <seccion>`), compárala con la de `productos`
   y corrige lo que desentone antes de pasar a la siguiente.
9. Termina la vuelta con una línea: sección, íconos hechos, total de `npm run estado`.

## Lista de control visual

- [ ] Se reconoce sin leer el nombre, también a 20 px.
- [ ] Parece dibujado por la misma mano que los de `productos`: mismo peso, curvas y aire.
- [ ] El contorno está completo. **Ningún corte parece un error**; solo se abre para dejar sitio a un modificador.
- [ ] La sombra ocupa la mitad derecha, está dentro de la forma y no tapa ni ensucia los detalles.
- [ ] No hay trazos pegados ni manchas en pequeño.
- [ ] Está centrado y tiene un tamaño visual parecido al de sus vecinos.
- [ ] Es distinto de las demás variantes de su familia.

## Orden y tamaño

| # | Sección | A dibujar | Claves |
|---|---|---|---|
| 1 | `sistema` | 148 | Base de todo. Flechas, casillas y candados definen familias que otras secciones reutilizan |
| 2 | `usuarios` | 54 | Pieza `usuario-abierto`; las caras comparten el mismo círculo |
| 3 | `documentos` | 99 | Casi todo sale de `archivo*` y `carpeta*` más un modificador |
| 4 | `negocios` | 78 | Pieza `correo*`; gráficas y calendarios como familias |
| 5 | `comunicacion` | 30 | Pieza `chat*` |
| 6 | `finanzas` | 65 | Monedas: mismo círculo o cuadro, cambia el símbolo |
| 7 | `edificios` | 27 | Variantes de casa y edificio realmente distintas |
| 8 | `editor` | 77 | Letras y números dibujados con trazos, nunca con `<text>` |
| 9 | `multimedia` | 95 | Controles de reproducción como familia |
| 10 | `diseno` | 80 | Los `layout-*` comparten el marco `cuadro` |
| 11 | `dispositivos` | 74 | Baterías, señal wifi y discos como familias |
| 12 | `desarrollo` | 21 | Ramas de git como familia |
| 13 | `mapas` | 84 | Pines y vehículos como familias; vehículos de perfil hacia la derecha, como `production` |
| 14 | `otros` | 41 | Objetos sueltos: cuida el tamaño visual |
| 15 | `clima` | 35 | Una sola nube y un solo sol para todos |
| 16 | `vegetacion` | 40 | Hojas, flores y árboles distintos por silueta, no por detalles. Compara con `leaf`, `plant` y `tree` |
| 17 | `comida` | 60 | Una forma principal reconocible y 3 detalles como máximo. Los platos hondos comparten tazón y las frutas redondas se distinguen por hoja, corte o textura |

Excluidos: 105 íconos de marcas (los 92 de `logos` y 13 repartidos). No cuentan para terminar.

## Cierre

Cuando `npm run siguiente` diga `TERMINADO`:

1. `npm run validar` sin errores y `npm run build` correcto.
2. Lámina de cada sección revisada una última vez.
3. Escribe `revision/ENTREGA.md`: total, bloqueados con su motivo, avisos justificados y dudas.
4. Responde exactamente `STEVEN_ICONS_TERMINADO` y detén el bucle.

Después habrá una revisión externa. Sus correcciones llegan en `revision/revision.json`, así:

```json
{ "home-4": { "estado": "corregir", "nota": "Se confunde con home-2 a 20 px" } }
```

Al corregir, cambia `estado` a `"corregido"`. No escribas `"aprobado"`: eso lo decide la revisión.
