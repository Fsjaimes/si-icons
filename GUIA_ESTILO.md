# Guía de estilo

El rasgo propio es **la diagonal**: cada ícono tiene el contorno completo y la mitad derecha con un
tono suave, partida con esa inclinación (8 de ancho por 15 de alto). La sombra, el grosor y el color los pone la librería: tú solo das la geometría.

## Medidas

| Qué | Valor |
|---|---|
| Lienzo | 24 × 24 |
| Trazo | 1.6, puntas y uniones redondas (automático) |
| Área útil | de 3 a 21; límite absoluto de 1.8 a 22.2 |
| Tamaños habituales | círculo r 9 · cuadro 17 × 17 · apaisado 18 × 14 · vertical 14 × 18 |
| Esquinas | radio 2 a 2.5 en contenedores, 1 a 1.5 en piezas pequeñas |
| Separación entre trazos (de centro a centro) | 3 o más; mínimo 2.6 |
| Decimales | 2 como máximo |
| Detalles interiores | 3 como máximo |

- Frente plano: sin perspectiva, degradados ni texto. Las letras se dibujan con trazos.
- Un punto se dibuja con `h.01` (`M12 17h.01`). Un punto grande es un círculo de radio 0.5: el trazo lo rellena.
- **Nada de aros diminutos:** un círculo hueco tiene radio 1.6 o más. Más pequeño, el agujero parece un defecto.
- **Aberturas del contorno:** entre un extremo abierto y cualquier otro trazo, 2.6 o más de centro a centro.
- **Borde de la sombra:** siempre lo marca el contorno, la diagonal o una curva que rodea al símbolo. Nunca un corte recto horizontal o vertical en una zona abierta.
- **Barras de «desactivado»** (`*-off`): interrumpe el dibujo a los lados de la barra o quita el detalle que cruza.
- Prefiere curvas suaves y formas sencillas. Si a 20 px se empasta, quita detalles.
- Las líneas inclinadas libres (lápices, nervaduras, brillos) siguen esa diagonal cuando tenga sentido.

## Formato

Un archivo por ícono, `iconos/<seccion>/<nombre>.json`:

```json
{
  "nombre": "homepage",
  "idea": "Casa con puerta y techo redondeado",
  "contorno": "M10.6 3.8a2.2 2.2 0 0 1 2.8 0l6 5…z",
  "trazos": "M9.5 20.7v-5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v5"
}
```

| Campo | Uso |
|---|---|
| `nombre`, `idea` | Obligatorios. `nombre` va en inglés, tal como está en el inventario: define la clase `si-<nombre>`. `idea` dice qué se dibuja y no se repite en ningún otro ícono |
| `contorno` | Forma principal cerrada. Recibe la sombra |
| `trazos` | Detalles y líneas que no reciben sombra |
| `sombra` | Solo si la zona sombreada no coincide con `contorno`: una o varias formas cerradas con `z` |
| `x` | Posición de la diagonal a media altura; 12 por defecto. Muévela si la forma principal no está centrada |
| `piezas` | Lista de piezas de `piezas.json` que se suman al dibujo |
| `deriva` | `{ "de": "arrow-right", "giro": 90, "espejo": "x" }`: copia girada o reflejada. La sombra se recalcula en la dirección correcta |
| `sin_sombra` | Motivo por el que no lleva sombra. Solo para signos sin área: flechas sueltas, letras, menús, comillas |
| `relleno` | Silueta maciza, sin trazo ni sombra. Solo para logos de `productos/`; no se combina con las demás formas |

Los íconos de `iconos/creados/` llevan además `autor` (usuario de GitHub de quien lo dibujó) y `etiquetas` (de 2 a 8 palabras para
encontrarlo en el buscador, en español e inglés). No se registran en `inventario.json`. Los campos `grosor` (trazo de un solo ícono) y `fondo`
(zona gris que se ve también sin sombra) están reservados a los retratos de `fsjaimes-inc`.

Cada `contorno`, `trazos` y `sombra` empieza con `M` mayúscula. Dentro del path puedes usar comandos relativos.

## Familias

- **Con modificador** (`file-add`, `mail-lock`, `chat-check`…): pieza `*-abierto`/`*-abierta` + pieza `mod-*`.
  `{ "nombre": "file-add", "idea": "Hoja con signo más", "piezas": ["archivo-abierto", "mod-add"] }`
- **Con símbolo dentro**: pieza completa (`archivo`, `carpeta`, `chat`, `escudo`, `circulo`, `cuadro`) + `trazos` centrados.
- **Direcciones** (`arrow-*`, `layout-left`…): dibuja una y saca las demás con `deriva`.
- **Mismo significado que uno ya aprobado** (`home` y `homepage`): puedes usar `deriva` sin giro. No más de una vez por ícono.
- ¿Una forma se repite en 3 íconos o más? Añádela a `piezas.json` y úsala.

Si algo tiene área cerrada, lleva sombra. No uses `sin_sombra` para ahorrarte el trabajo.
