import { h } from 'vue';
const props = { size: { type: [Number, String], default: 24 }, strokeWidth: { type: [Number, String], default: 1.6 }, shade: { type: [Number, Boolean], default: false }, title: String };
export function crear(nombre, linea, sombra, grosor, fondo, relleno) {
  const C = p => {
    const op = p.shade === true ? 0.16 : Number(p.shade);
    return h('svg', { xmlns: 'http://www.w3.org/2000/svg', width: p.size, height: p.size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': p.strokeWidth, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(p.title ? { role: 'img', 'aria-label': p.title } : { 'aria-hidden': 'true' }) },
      [p.title ? h('title', p.title) : null, fondo ? h('path', { d: fondo, fill: 'currentColor', stroke: 'none', opacity: 0.16 }) : null, sombra && op ? h('path', { d: sombra, fill: 'currentColor', stroke: 'none', opacity: op }) : null, h('path', relleno ? { d: linea, fill: 'currentColor', stroke: 'none' } : { d: linea })]);
  };
  C.props = grosor ? { ...props, strokeWidth: { ...props.strokeWidth, default: grosor } } : props;
  C.displayName = nombre;
  return C;
}
