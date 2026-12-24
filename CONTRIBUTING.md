# Aportar un ícono

Puedes crear tu propio ícono y proponerlo para Steven Icons. Si se aprueba, entra en la sección **Creados** con tu usuario de GitHub como autor.

## Pasos

1. Haz un **fork** de [Fsjaimes/si-icons](https://github.com/Fsjaimes/si-icons) y clónalo. Necesitas Node 20 o superior.

   ```bash
   git clone https://github.com/TU-USUARIO/si-icons.git
   cd si-icons
   npm ci
   ```

2. Abre tu agente en esa carpeta y pídele el ícono: «Crea un ícono de una guitarra».
   - **Claude Code** usa sola la skill `crear-icono`. También puedes escribir `/crear-icono`.
   - **Otros agentes** (Codex, Gemini…): pídeles que sigan `AGENTS.md`.
   - **Sin agente**: sigue tú los pasos de [la skill](.claude/skills/crear-icono/SKILL.md) y la [guía de estilo](GUIA_ESTILO.md).
3. Mira la imagen que genera y pide los cambios que quieras.
4. Sube tu rama y abre un **pull request** hacia `main`.

Una revisión automática comprueba el formato y genera una imagen del ícono. La aprobación final es de [Fsjaimes](https://github.com/Fsjaimes), que puede pedir cambios o rechazar un aporte que no encaje.

## Qué se acepta

- Solo archivos nuevos en `iconos/creados/`, uno por ícono, o correcciones de los tuyos.
- Dibujos originales, hechos por ti o por tu agente. Nada copiado, calcado ni convertido de otra librería.
- Sin logos ni símbolos de marcas.
- El estilo de la librería: `npm run validar` debe terminar con 0 errores.

Para cambiar otra cosa, como el catálogo o los scripts, abre primero un *issue*.

## Condiciones del aporte

Al marcar la casilla del pull request declaras que:

1. El dibujo es original, tienes derecho a aportarlo y, hasta donde sabes, no infringe derechos de terceros.
2. Conservas tus derechos de autor sobre él y concedes a Fsjaimes una licencia mundial, gratuita, no exclusiva, perpetua, irrevocable y sublicenciable para usar, reproducir, modificar, distribuir y comercializar tu aporte como parte de Steven Icons, bajo la licencia que decida para la librería.
3. Aceptas que el ícono se modifique, se renombre o se retire. Mientras esté en la librería, se te reconoce como autor en el catálogo.
4. El aporte es voluntario y no genera pago.

Tener un aporte aceptado no concede permiso para usar el resto de la librería: eso sigue sujeto a [LICENSE](LICENSE).
