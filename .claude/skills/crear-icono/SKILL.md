---
name: crear-icono
description: Dibuja un ícono nuevo para Steven Icons (si-icons) con el estilo de la librería, lo guarda en la sección «Creados», lo comprueba y prepara el pull request. Úsala cuando alguien pida crear, diseñar, dibujar, corregir o aportar un ícono propio, o un logo o símbolo para la librería.
---

# Crear un ícono para Steven Icons

Resultado: **un archivo** `iconos/creados/<nombre>.json`, comprobado y visto en imagen, listo para un pull request.
Se trabaja en la raíz de un clon de `si-icons`. Si falta `node_modules`, ejecuta `npm ci`.

## 1. Acuerda qué se dibuja

- Si el pedido es claro («una guitarra»), sigue. Pregunta solo si cabe más de un dibujo muy distinto.
- Busca si ya existe, en inglés y con sinónimos: `grep -rilE 'guitar|music' iconos inventario.json`. Si hay uno que sirve, enséñaselo a la persona antes de dibujar otro.
- **No se admiten** logos ni símbolos de marcas, retratos ni personajes con derechos. Si lo pedido es un logo de marca, explícalo y propone un símbolo genérico.
  - **Excepción temporal:** si la persona dice que el ícono es parte de `fsjaimes-inc`, se admite su logo, avatar o retrato ilustrado. Vale solo para ese ícono; el resto de la skill se cumple igual.
- Elige el nombre en inglés, en minúsculas y con guiones: `electric-guitar`. No puede existir en `inventario.json` ni terminar en `-shade`.
- Necesitas el usuario de GitHub de la persona para `autor`. Si no lo sabes, pregúntalo; no lo inventes.

## 2. Aprende el estilo

Lee [GUIA_ESTILO.md](../../../GUIA_ESTILO.md) completo: medidas, formato y campos. Después mira la librería:

```bash
npm run lamina -- productos
```

Abre `laminas/productos.png` y dos o tres `.json` de íconos con una forma parecida a la tuya. Lo esencial:

- Lienzo 24 × 24, dibujo entre 3 y 21, trazo de 1.6 con puntas redondas (lo pone la librería).
- Una forma principal **cerrada** en `contorno`, que recibe la sombra, y como máximo 3 detalles en `trazos`.
- 2.6 o más entre los centros de dos trazos. Sin aros diminutos, texto, degradados ni perspectiva.
- La sombra diagonal se calcula sola. No la dibujes a mano salvo en el caso que describe la guía.

## 3. Dibuja

Escribe `iconos/creados/<nombre>.json`:

```json
{
  "nombre": "gift-card",
  "idea": "Tarjeta con lazo de regalo en la esquina",
  "autor": "usuario-de-github",
  "etiquetas": ["tarjeta de regalo", "bono", "voucher"],
  "contorno": "M…z",
  "trazos": "M…"
}
```

`etiquetas` son de 2 a 8 palabras de búsqueda, en español e inglés.

**El dibujo es original.** No abras, copies, calques ni conviertas SVG de Remix Icon, Lucide, Tabler, Material, Phosphor u otra
librería, ni reproduzcas sus paths de memoria. Parte del objeto real y constrúyelo con formas simples.

## 4. Comprueba y mira

```bash
npm run validar -- <nombre>
npm run lamina -- <nombre> homepage invoicing settings user file
```

- Corrige todos los `ERROR` y atiende los `aviso`. No esquives un aviso: si crees que no aplica, dilo en el pull request.
- **Abre `laminas/lote.png` y mírala.** Que valide no basta. Revisa:
  - ¿Se reconoce sin leer el nombre, también en el tamaño pequeño?
  - ¿Pesa y ocupa lo mismo que los de al lado?
  - ¿Hay zonas empastadas, puntas sueltas o huecos que parezcan un error?
  - ¿La sombra cae en la mitad derecha y sigue la diagonal?
- Corrige y repite hasta que parezca de la misma mano. Lo normal son dos o tres vueltas.

Muéstrale la imagen a la persona y ajusta lo que pida.

## 5. Prepara el pull request

El cambio contiene **solo** archivos de `iconos/creados/`. No toques `piezas.json`, `inventario.json`, `scripts/`, `README.md` ni otros
íconos, y no ejecutes `npm run build`: `dist/` se reconstruye solo al aprobar el aporte. Si `git status` muestra algo más, avísale a la persona.

Haz commit, push o abre el pull request **solo cuando la persona lo pida**:

```bash
git switch -c icono/<nombre>
git add iconos/creados/<nombre>.json
git commit -m "feat(creados): agregar <nombre>"
git push -u origin icono/<nombre>
```

El push va al fork de la persona y el pull request, de ese fork a `main` de `Fsjaimes/si-icons`. La plantilla pide aceptar las
condiciones de [CONTRIBUTING.md](../../../CONTRIBUTING.md): **esa casilla la lee y la marca la persona, no tú.**
