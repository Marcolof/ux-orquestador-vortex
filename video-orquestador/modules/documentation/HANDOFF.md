# Handoff — Hub y video del Orquestador UX

Traspaso para quien continúe este proyecto: qué hay, en qué estado está y cómo se trabaja.

- **Fecha:** 2026-10-08
- **Versión que se entrega:** video y guion v0.4.0 (contenido del Orquestador 0.4.x)
- **Recorrido y pendientes:** ver `historial.html` en esta misma documentación.

## Estado y alcance

El proyecto explica cómo funciona Project Orchestrator UX con un video de 2 minutos y su guion, reunidos en un Hub local. Todo funciona en local; no está publicado ni en un repositorio.

**Fuera de alcance:** publicación, locución grabada y MP4 renderizado (están en el roadmap).

## Qué se entrega y en qué estado

| Artefacto | Aprobación | Vigencia | Ubicación |
|---|---|---|---|
| Video explicativo (reproductor web) | para revisar | vigente | `modules/presentation/dist/index.html` |
| Guion del video | para revisar | vigente | `modules/documentation/GUION.md` |
| Historial y roadmap | borrador | vigente | `modules/documentation/HISTORIAL.md` |
| Hub | borrador | vigente | `index.html` |

Ningún artefacto está aprobado todavía.

## Enlaces

- Hub: http://localhost:4740
- Video: http://localhost:4740/modules/presentation/dist/index.html
- Documentación: http://localhost:4740/modules/documentation/

## Estructura

```
video-orquestador/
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

Desde la raíz del proyecto:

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

## Validación

- **Ejecutada (2026-10-08):**
  - TypeScript y ESLint sin errores;
  - un fotograma revisado por escena;
  - enlaces Hub ↔ módulos;
  - el video entra en la pantalla con sus controles en 1366×768, 1920×1080 y 1280×650;
  - documentación sin scroll horizontal en móvil.
- **Pendiente:** ver el video completo en reproducción continua, y la revisión de contenido de la persona responsable.

## Riesgos y pendientes

- La carpeta no tiene git: un cambio no se puede deshacer salvo con copias manuales.
- El Hub enlaza a archivos locales; para compartirlo hay que copiar la carpeta completa (sin `node_modules`) o publicarlo con autorización.
- El ejemplo del video es ilustrativo; no muestra resultados reales.
