# Handoff — Hub y video del Orquestador UX

Traspaso para quien continúe este proyecto: qué hay, en qué estado está y cómo se trabaja.

- **Fecha:** 2026-12-29
- **Versión que se entrega:** video nuevo de la 6.5 (1:23), con efectos de sonido suaves que se pueden apagar. El video y el guion v0.4.0 se conservan como versión anterior.
- **Recorrido y pendientes:** ver `historial.html` en esta misma documentación.

## Estado y alcance

El proyecto explica cómo funciona Project Orchestrator UX con un video de 2 minutos y su guion, reunidos en un Hub. Se trabaja en local y se versiona en el monorepo del Orquestador, junto con el plugin.

**Fuera de alcance por ahora:** actualizar el video y el guion a la 0.5.0 (decisión de la persona responsable: no se tocan hasta nuevo aviso), locución grabada y MP4 renderizado.

## Qué se entrega y en qué estado

| Artefacto | Aprobación | Vigencia | Ubicación |
|---|---|---|---|
| Video nuevo: el anterior frente a la 6.5 | para revisar | vigente | `modules/presentation/dist/comparacion/index.html` |
| Guía de instalación con prompt para copiar | para revisar | vigente (6.5.1) | `modules/installation/index.html` |
| Video explicativo (reproductor web) | para revisar | desactualizado: muestra la 0.4.0 | `modules/presentation/dist/index.html` |
| Guion del video | para revisar | desactualizado: describe la 0.4.0 | `modules/documentation/GUION.md` |
| Versiones del Orquestador | para revisar | vigente (6.5.1) | `modules/documentation/VERSIONES.md` |
| Historial y roadmap | borrador | vigente | `modules/documentation/HISTORIAL.md` |
| Hub | borrador | vigente | `index.html` |

Ningún artefacto está aprobado todavía.

### Cómo cambiar el video nuevo

El código está en `modules/presentation/src/comparacion/`: `Comparacion.tsx` (escenas y textos), `piezas.tsx` (las piezas que se transforman, una por especialidad), `tiempo.ts` (duración, partes y ritmo) y `datos.json` (versión y cifras). El reproductor es `web/comparacion.tsx`. En `modules/presentation`, `npm run web:comparacion` lo reconstruye. Las cifras (1 a 12 especialidades, 22 a 65 casos, 19.900 a 16.800 palabras) se contaron en las carpetas de la 0.5.0 y la 6.5.

### Cuándo revisarlo

El video depende de la versión del plugin. **En cada versión nueva**, desde `modules/presentation`:

1. `npm run vigencia` compara versión, especialidades, casos y palabras, y lista lo que quedó atrás. Necesita la carpeta del plugin al lado de `video-orquestador/`.
2. `npm run vigencia -- --cifras` trae los números. Si cambió la cantidad de especialidades, hay que sumar o quitar su pieza en `piezas.tsx`.
3. Decidir si la versión trae algo que valga la pena contar. Eso no lo resuelve el control.
4. `npm run web:comparacion`, revisarlo en el Hub y actualizar la versión en la tarjeta, el historial y este documento.
5. Sumar la versión arriba de todo en `VERSIONES.md`, contada para quien usa el Orquestador, y ejecutar `node modules/documentation/build.mjs`. El paso 1 avisa si falta.
6. Subir el ZIP a la carpeta de Drive del equipo y actualizar en la guía de instalación la versión, los dos links y la huella SHA-256. El paso 1 avisa si la guía quedó atrás. La presentación del equipo en FigJam también nombra la versión y enlaza al ZIP.

### Qué le falta al video respecto de la 0.5.0

- Repositorios externos: copia local, rama propia en el repo del cliente (con autorización) o sólo lectura, con el espacio de trabajo al lado del repo.
- Datos sensibles: sin secretos ni datos personales reales; servicios simulados, nunca producción.
- Métodos UX: propuesta agrupada y evidencia declarada (hipótesis o plantilla).
- Tarjetas del Hub sólo con ícono, título, descripción breve y estado.

## Enlaces

- Local: Hub en http://localhost:4740 · video en `/modules/presentation/dist/index.html` · documentación en `/modules/documentation/`.
- Repositorio: https://github.com/Marcolof/ux-orquestador-vortex (rama `main`; este proyecto vive en `video-orquestador/`).
- Publicación: proyecto de Vercel existente, https://ux-orquestador-vortex.vercel.app/, con *Root Directory* `video-orquestador`. Cada push a `main` despliega solo. `.vercelignore` deja afuera el estado interno (`.project/`).

## Estructura

```
ux-orquestador-vortex/                       monorepo (git)
├── Orquestador de proyectos UX v1/          el plugin
└── video-orquestador/                       este proyecto
    ├── index.html · serve.mjs · start-hub.cmd   Hub y servidor local
    ├── .project/project.yaml                    estado del proyecto
    └── modules/
        ├── presentation/                        proyecto Remotion del video
        │   ├── src/script.ts                    locución y mensajes de pie
        │   ├── src/Video.tsx                    escenas y animación (reloj global en segundos)
        │   ├── src/theme.ts                     colores, tamaño y títulos de escena
        │   └── web/                             reproductor web que se ve desde el Hub
        └── documentation/                       guion, historial, este handoff y sus vistas
```

## Fuentes de verdad

- **Contenido del video:** `GUION.md`. Primero se cambia el guion; después `script.ts`, `theme.ts` y `Video.tsx`.
- **Qué hace el Orquestador:** el plugin en `Orquestador de proyectos UX v1/plugins/project-orchestrator-ux/`; sus versiones, en `VERSIONES.md`.
- **Estado de cada entregable:** `.project/project.yaml`.
- **Vistas HTML de la documentación:** son derivadas de los `.md`; no se editan a mano.

## Cómo se trabaja

Requiere Node.js. Comandos desde `modules/presentation/`:

```
npm run dev      # Studio en http://localhost:4730 para editar el video
npm run web      # reconstruye el reproductor (dist/index.html)
npm run render   # genera out/orquestador-ux-0.4.0.mp4
npx remotion still Orquestador out/stills/x.png --frame=N --scale=0.5   # un fotograma para revisar
```

Desde `video-orquestador/`:

```
start-hub.cmd                          # o: node serve.mjs → http://localhost:4740
node modules/documentation/build.mjs   # regenera las vistas de todos los .md
```

## Flujo para un cambio

1. Editar `GUION.md` y regenerar las vistas.
2. Llevar el cambio a `script.ts`, `theme.ts` o `Video.tsx`.
3. Revisar fotogramas de las escenas afectadas y correr `npx tsc --noEmit`.
4. Reconstruir el reproductor con `npm run web` y comprobarlo desde el Hub.
5. Actualizar el estado en `.project/project.yaml` y sumar la fila en `HISTORIAL.md`.
6. Commit y push al monorepo, cada uno con autorización explícita. Vercel despliega desde el mismo proyecto y la misma URL; no crear otro.

## Validación

- **Ejecutada (2026-10-08):**
  - TypeScript y ESLint sin errores;
  - un fotograma revisado por escena;
  - enlaces Hub ↔ módulos;
  - el video entra en la pantalla con sus controles en 1366×768, 1920×1080 y 1280×650;
  - documentación sin scroll horizontal en móvil.
- **Ejecutada (2026-10-09):** vistas de la documentación regeneradas con el historial 0.5.0.
- **Pendiente:**
  - ver el video completo en reproducción continua;
  - revisión de contenido de la persona responsable.

## Riesgos y pendientes

- El video y el guion describen la 0.4.0: quien lo vea no conoce lo nuevo de la 0.5.0. Mostrarlo aclarando la versión o actualizarlo cuando se decida.
- La URL pública no debe enlazar a `localhost`; el Hub usa rutas relativas.
- El ejemplo del video es ilustrativo; no muestra resultados reales.
