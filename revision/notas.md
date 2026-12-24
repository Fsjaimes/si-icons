# Notas de revisión

## Avisos justificados (sección `sistema`)

Todos los avisos de similitud (85 %–93 %) reportados por `npm run validar -- sistema` corresponden a familias que comparten obligatoriamente la misma pieza contenedora de `piezas.json` (según `GUIA_ESTILO.md`), donde el perímetro común domina el cálculo de IoU aunque el símbolo interior sea claramente distinto incluso a 20 px:

- **Familia `circulo` (`piezas.json`):** `checkbox-blank-circle`, `information` (`i`), `error-warning` (`!`), `time` (manecillas), `add-circle` (`+`), `indeterminate-circle` (`-`), `arrow-up-circle`, `arrow-right-circle`, `arrow-down-circle`, `arrow-left-circle`.
- **Familia `cuadro` (`piezas.json`):** `checkbox-blank`, `checkbox-indeterminate` (`-`), `add-box` (`+`).
- **Familia casillas múltiples:** `checkbox-multiple-blank` vs `checkbox-multiple` (mismo par de cuadros apilados, con y sin visto).
- **Familia `escudo` (`piezas.json`):** `shield-cross` (`+`) vs `shield-keyhole` (cerradura).
- **Familia `lupa` (`piezas.json`):** `search` (lente libre), `zoom-in` (`+`), `zoom-out` (`-`) y `productos/study` (gráfica de barras).
- **`star-half`:** alineada a la mitad izquierda exacta de `star` con corte recto en `x=12` para superposición en valoraciones (aviso de descentrado justificado por revisión).

## Avisos justificados (sección `usuarios`)

- **Familia `usuario-abierto` (`piezas.json`):** `admin`, `user-add`, `user-heart`, `user-location`, `user-received`, `user-received-2`, `user-settings`, `user-shared`, `user-shared-2`, `user-star` comparten la silueta de `usuario-abierto` con modificadores distintos en la esquina inferior derecha.
- **Familia de caras `circulo` (`piezas.json`):** `emotion`, `emotion-happy`, `emotion-normal`, `emotion-unhappy` comparten el círculo contenedor `circulo` y cambian únicamente ojos y boca.

## Avisos justificados (sección `documentos`)

- **Familia `archivo` y `archivo-abierto` (`piezas.json`):** `file-text`, `file-list`, `file-code`, `file-chart-2`, `file-gif`, `file-word`, `file-ppt`, `file-excel`, `file-hwp` y los `file-*` con modificador (`mod-*`) comparten la hoja base `archivo`/`archivo-abierto` de `piezas.json`.
- **Familia `carpeta` y `carpeta-abierta` (`piezas.json`):** `folder`, `folder-2`, `folder-chart-2`, `folder-shield-2` y los `folder-*` con modificador (`mod-*`) comparten la carpeta base `carpeta`/`carpeta-abierta` de `piezas.json`.
- **Familia portapapeles:** `clipboard` y `task` comparten el mismo portapapeles con pinza superior, diferenciándose en el visto central.

## Avisos justificados y ajustes (sección `negocios`)

- **Ajustes realizados al cerrar la sección:** centrado vertical de `projector` (desplazado -1.5 px) y verificación completa de láminas `negocios.png` y `negocios-2.png`.
- **Avisos justificados:** familia `correo`/`correo-abierto` (`mail*`), familia `calendario` (`calendar*`) y `slideshow`/`slideshow-3` comparten contenedor base obligatorio con modificadores/símbolos distintos.

## Avisos justificados y ajustes (sección `comunicacion`)

- **Revisión de sección:** `comunicacion.png` revisada ícono por ícono sin desajustes ni aros diminutos.
- **Avisos justificados:** familia `chat`/`chat-abierto` (`chat-*`, `message*`, `feedback`, `questionnaire`) comparte la burbuja contenedora obligatoria de `piezas.json` con símbolos o modificadores distintos.

## Avisos justificados y ajustes (sección `finanzas`)

- **Ajustes realizados:** ampliación y claridad del símbolo `$` en `coupon-3`; revisión completa de `finanzas.png` y `finanzas-2.png`.
- **Avisos justificados:** `copper-coin`/`copper-diamond` comparten `circulo`, `ticket-2`/`coupon-3` comparten la silueta de cupón con estrella vs `$`, e `increase-decrease`/`file-excel-2` comparten `cuadro` con trazo diagonal.

## Avisos justificados y ajustes (sección `edificios`)

- **Revisión de sección:** `edificios.png` (27 íconos) revisada completa frente a `productos.png`. Tamaños uniformes, variantes de casa (`home`–`home-8`), edificio (`building`–`building-4`) y tienda (`store`–`store-3`) claramente diferenciadas y legibles a 20 px.
- **Avisos justificados:** `home-smile-2` vs `home-2` (86 %) comparten la silueta de casa con aleros sobresalientes, diferenciándose claramente por los ojos y la sonrisa interior.

## Avisos justificados y ajustes (sección `editor`)

- **Ajustes realizados:** ajuste del eje de sombra `x` en `list-check-2`, `send-backward`, `number-9` y `number-4`; rediseño de `link-unlink` con barra diagonal cortada, de `double-quotes-*`/`single-quotes-*` como bloques redondeados con cola y mayor separación en `text-direction-l/r`; revisión completa de `editor.png` y `editor-2.png` (77 íconos).
- **Avisos justificados:** `indent-increase` vs `indent-decrease` (91 %) comparten las cuatro líneas de párrafo cambiando únicamente la dirección de la flecha izquierda.

## Avisos justificados y ajustes (sección `multimedia`)

- **Ajustes realizados:** cierre de esquina superior izquierda y sombra en `volume-off-vibrate`, centrado horizontal de `volume-down`, ajuste de eje `x` en `skip-back` y revisión completa de `multimedia.png` y `multimedia-2.png` (95 íconos).
- **Avisos justificados:** familias `circulo` (`play-circle`, `pause-circle`, `record-circle`, `stop-circle`), `camara-video` (`video-add`, `video-upload`, `video-download`), `camera`/`camera-switch` y etiquetas panorámicas `hq`/`hd` comparten marco contenedor con símbolos interiores distintos.

## Avisos justificados y ajustes (sección `diseno`)

- **Ajustes realizados:** mayor separación del clip en `ball-pen`, unión exacta del mango en `brush-2` y revisión completa de `diseno.png` y `diseno-2.png` (80 íconos).
- **Avisos justificados:** todos los `layout-*` y `t-box` comparten obligatoriamente la pieza `cuadro` de `piezas.json` (según `PLAN.md`), diferenciándose claramente en sus particiones interiores.

## Avisos justificados y ajustes (sección `dispositivos`)

- **Ajustes realizados:** ajuste de altura superior en `remote-control-2` dentro del área útil y revisión completa de `dispositivos.png` y `dispositivos-2.png` (74 íconos).
- **Avisos justificados:** `battery-saver`/`battery-2-charge` comparten `bateria-vertical` y `signal-wifi`/`-1`/`-2`/`-3` comparten el abanico de señal inalámbrica cambiando únicamente las bandas de nivel interior.

## Avisos justificados y ajustes (sección `desarrollo`)

- **Revisión de sección:** `desarrollo.png` (21 íconos) revisada completa frente a `productos.png`, con 0 errores y 0 avisos en toda la sección. Familia Git (`git-commit`, `git-branch`, `git-merge`, `git-pull-request`, `git-repository*`) y familia terminal/código limpias y diferenciadas a 20 px.

## Avisos justificados y ajustes (sección `mapas`)

- **Ajustes realizados:** centrado vertical de `car` (-1.2 px), rediseño de `parking-box` como señal vial con poste para evitar similitud con `file-ppt-2`, corrección del cierre en `map-2` y revisión completa de `mapas.png` y `mapas-2.png` (84 íconos; todos los vehículos de perfil mirando a la derecha como `production`).
- **Avisos justificados:** `map-pin-time`/`map-pin-add` comparten la pieza `pin`, y `compass`/`steering` comparten `circulo` con `copper-coin`/`gradienter` pero con símbolos interiores distintos.

## Avisos justificados y ajustes (sección `otros`)

- **Ajustes realizados:** ajuste de la toma de tierra en `outlet` para evitar aspecto facial, mayor separación entre paleta y pelota en `ping-pong` y revisión completa de `otros.png` (41 íconos, 0 errores y 0 avisos; `umbrella` y `leaf` derivan de `surety` y `agriculture`).

## Avisos justificados y ajustes (sección `clima`)

- **Ajustes realizados:** recorte limpio de la nube trasera en `cloudy` para evitar cruce interior y revisión completa de `clima.png` (35 íconos, 0 errores y 0 avisos; todos comparten la misma familia de nube `nube`/`nube-alta`/`nube-abierta` y sol `sol`).
