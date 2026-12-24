# Steven Icons

Librería de íconos originales: **más de 1.100 íconos en 19 secciones**, con y sin sombra, para usar como componentes Vue 3, clases CSS o SVG.

![Muestra de íconos de la librería](docs/iconos.png)

Todos comparten el mismo dibujo: contorno completo, trazo de 1.6 sobre un lienzo de 24 × 24 y una sombra opcional partida por una misma diagonal. El color es siempre el del texto.

![Los mismos íconos sin sombra y con sombra](docs/sombra.png)

## Instalar

Con pnpm:

```bash
pnpm add git+https://github.com/Fsjaimes/si-icons.git
```

Con npm:

```bash
npm install git+https://github.com/Fsjaimes/si-icons.git
```

El paquete se llama `si-icons`, y ese es el nombre que se importa. Los componentes necesitan Vue 3.3 o superior; las clases CSS funcionan sin Vue.

Para traer la última versión: `pnpm update si-icons` o `npm update si-icons`.

## Usar en Vue 3

```vue
<script setup>
import { SiHomepage, SiInvoicing } from 'si-icons'
</script>

<template>
  <SiHomepage />
  <SiInvoicing shade :size="32" class="text-gray-500" title="Facturación" />
</template>
```

Solo entran en tu proyecto los íconos que importas.

| Propiedad | Por defecto | Qué hace |
|---|---|---|
| `size` | `24` | Tamaño en píxeles |
| `shade` | `false` | Agrega la sombra. Con un número cambias su intensidad: `:shade="0.3"` (la normal es 0.16) |
| `stroke-width` | `1.6` | Grosor del trazo |
| `title` | — | Texto para lectores de pantalla |

Si el nombre viene de tus datos, usa `Icon`. Incluye toda la librería en el paquete final:

```vue
<script setup>
import { Icon } from 'si-icons/all'
</script>

<template>
  <Icon name="homepage" :size="20" />
</template>
```

## Usar en HTML

```js
import 'si-icons/css'           // todos los íconos
import 'si-icons/css/sistema'   // o solo una sección
```

```html
<i class="si-homepage"></i>        <!-- sin sombra -->
<i class="si-homepage-shade"></i>  <!-- con sombra -->
```

El tamaño y el color son los del texto (`font-size` y `color`). Todos los íconos tienen las dos clases; en los que no llevan sombra, como flechas sueltas, letras y signos, se ven igual.

El prefijo `si` significa *Steven Icons*. Los nombres van en inglés y siguen los de Remix Icon para facilitar el cambio: `ri-home-line` pasa a ser `si-home`. Los dibujos son originales.

## Catálogo

```bash
npm install
npm run build
```

Abre `dist/catalogo.html` en el navegador. Puedes buscar en español o inglés, probar color, tamaño y sombra, y copiar el código de cada ícono.

![Catálogo con buscador y secciones](docs/catalogo.png)

![Ficha de un ícono con su código](docs/ficha.png)

## Secciones

| Sección | CSS | Íconos | Contenido |
|---|---|---:|---|
| Productos | `productos` | 23 | Módulos de gestión |
| Sistema | `sistema` | 148 | Acciones y estados de uso diario |
| Usuarios | `usuarios` | 54 | Personas, cuentas y emociones |
| Documentos | `documentos` | 99 | Archivos, carpetas y notas |
| Negocios | `negocios` | 78 | Correo, agenda y gráficas |
| Comunicación | `comunicacion` | 30 | Mensajes y conversaciones |
| Finanzas | `finanzas` | 65 | Pagos, compras y precios |
| Edificios | `edificios` | 27 | Casas, sedes y comercios |
| Editor | `editor` | 77 | Formato de texto y listas |
| Multimedia | `multimedia` | 95 | Imagen, audio y video |
| Diseño | `diseno` | 80 | Dibujo, color y composición |
| Dispositivos | `dispositivos` | 74 | Equipos, conexión y energía |
| Desarrollo | `desarrollo` | 21 | Código y repositorios |
| Mapas y transporte | `mapas` | 85 | Lugares, rutas y vehículos |
| Otros | `otros` | 41 | Objetos, deportes y naturaleza |
| Clima | `clima` | 35 | Tiempo y temperatura |
| Vegetación | `vegetacion` | 43 | Plantas, flores, árboles y paisajes |
| Comida | `comida` | 67 | Platos, panadería, frutas y dulces |
| Creados | `creados` | | Aportes de otras personas, con su autor |

## Crear tu propio ícono

Cualquier persona puede proponer un ícono. Con un agente, como Claude Code, haz un fork, clónalo, ejecuta `npm ci` y pídele:

> Crea un ícono de una guitarra

La skill [crear-icono](.claude/skills/crear-icono/SKILL.md) le indica el estilo, dónde guardarlo y cómo comprobarlo. Después abres un pull request y, si se aprueba, el ícono entra en la sección **Creados** con tu nombre. Los pasos completos y las condiciones están en [CONTRIBUTING.md](CONTRIBUTING.md).

## Agregar íconos o secciones (mantenimiento)

1. Registra los nombres en `inventario.json`, en una sección existente o nueva. Con `"tambien": ["mapas"]` el ícono se muestra además en otra sección.
2. Dibuja cada ícono en `iconos/<seccion>/<nombre>.json` según la [guía de estilo](GUIA_ESTILO.md). La sombra se calcula sola.
3. Si la sección es nueva, ponle nombre, descripción e ícono en `SEC`, dentro de `scripts/catalogo.plantilla.html`.
4. Sube la versión en `package.json` y vuelve a sellar los archivos protegidos con el comando de abajo.
5. Ejecuta `npm run validar` y `npm run build`, y sube el cambio. `dist/` es lo que instalan los proyectos: si no lo incluyes, GitHub lo reconstruye al llegar a `main`.

Agregar íconos no afecta a los proyectos que ya usan la librería. Renombrarlos o borrarlos sí.

## Desarrollo

| Comando | Qué hace |
|---|---|
| `npm run estado` | Avance por sección |
| `npm run siguiente` | Próximo lote por dibujar o corregir |
| `npm run validar` | Comprueba formato, medidas, duplicados y archivos protegidos |
| `npm run lamina -- sistema` | Imagen PNG para revisar íconos o secciones |
| `npm run build` | Genera `dist/`, con el catálogo en `dist/catalogo.html` |

El trabajo de dibujo se organiza en [PLAN.md](PLAN.md), con las normas de [GUIA_ESTILO.md](GUIA_ESTILO.md).

Si cambias a propósito un archivo protegido, vuelve a sellarlo (solo mantenimiento, no el agente que dibuja):

```bash
node --input-type=module -e "import{protegidos,huella,en}from'./scripts/lib.mjs';import fs from'fs';fs.writeFileSync(en('scripts/huellas.json'),JSON.stringify(Object.fromEntries(protegidos().map(f=>[f,huella(f)])),null,1))"
```

## Licencia

© 2026 [Fsjaimes](https://github.com/Fsjaimes). Todos los derechos reservados. El repositorio es público para consulta; usar, copiar, modificar o distribuir los íconos o el código requiere autorización escrita del autor, salvo para proponer cambios según [CONTRIBUTING.md](CONTRIBUTING.md). Consulta el archivo [LICENSE](LICENSE).
