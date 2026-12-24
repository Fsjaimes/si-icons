# Prompt para el bucle

Copia este texto como instrucción de cada vuelta. El agente debe ejecutarse en la carpeta del proyecto y **poder abrir imágenes PNG**.

```text
Trabaja en este proyecto siguiendo AGENTS.md, PLAN.md y GUIA_ESTILO.md. Léelos si no los tienes en contexto.
Ejecuta UNA vuelta completa del bucle descrito en PLAN.md: pide el lote con `npm run siguiente`, dibuja los íconos
con diseños originales, valida, genera la lámina, abre la imagen y corrige hasta que cumplan la lista de control visual.
No copies íconos de ninguna librería, no toques archivos protegidos y no hagas commits.
Termina con una línea de avance. Si no queda nada pendiente, haz el cierre y responde ICONOS_SODEKER_TERMINADO.
```

- **Condición de parada:** la respuesta contiene `ICONOS_SODEKER_TERMINADO`.
- **Vueltas previstas:** unas 90 con lotes de 12, sin contar correcciones. Pon un tope de 130.
- **Recomendado:** detén el bucle al terminar `sistema` y pide una revisión antes de seguir. Corregir el rumbo con 148 íconos es mucho más barato que con 1.008.
