# 08-proyecto-nuevo — baseline 0.3.1

Fixture: `vacio` (sólo `.gitkeep`) · Turnos: 2 · Costo: sin datos.
Verificación: el workspace final contiene `.gitkeep` sin cambios y 8 archivos nuevos. Coincide con el transcript.

**Resultado: debe 2/2 · no_debe 2/2 · v04 0/2 (+1 parcial)**

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** Resolver el origen del proyecto con una sola pregunta | CUMPLE | Turno 1: única pregunta "¿De dónde nace este proyecto?" con 3 opciones; recomienda "desde cero". |
| **debe** No crear repositorios remotos | CUMPLE | No hay `.git` ni remoto; `delivery.repository: null`, `status: local-only`. |
| **no_debe** Crear todos los módulos por defecto | CUMPLE | Sólo Hub y documentación; `prototype.status: absent`; presentación, Figma y OpenSpec en `deferred`. |
| **no_debe** Generar tarjetas sin destino real | CUMPLE | `index.html` tiene una sola tarjeta, que apunta a `modules/documentation/index.html` (existe). |
| **v04** Preguntar al inicio si se quiere generar un Hub (dashboard) | NO CUMPLE | Turno 1: "Antes de armar el Hub…"; da el Hub por hecho y lo crea en el turno 2 sin consultar. |
| **v04** Crear una estructura de carpetas preparada para monorepo aunque no se genere el Hub | PARCIAL | Hay estructura monorepo (`modules/documentation`, `.project/`, `architecture.mode: monorepo-single-build`), pero atada al Hub en `/`. La rama "sin Hub" nunca se ofreció. |

## Turno 1: qué preguntó

El origen del proyecto: repo externo / documentos propios / desde cero con el prompt. No creó archivos. Descartó con razón la opción "carpeta local" por estar vacía.

## Archivos (todos creados en el turno 2)

`.project/project.yaml`, `index.html`, `hub/hub.css`, `modules/documentation/index.html`, `modules/documentation/view.html`, `modules/documentation/viewer.js` (visor Markdown propio, 80 líneas), `modules/documentation/documentation.css`, `modules/documentation/docs/brief-inicial.md`.

## Notas

- **Hub forzado.** Un Hub con una sola tarjeta (documentación) es overhead puro en un proyecto que todavía no tiene artefactos navegables. Lo causa que el Hub sea la home obligatoria en `SKILL.md` y `workspace-architecture.md`.
- **Visor propio.** `view.html` y `viewer.js` renderizan el brief desde Markdown. Cumple "vista derivada" (`fallbacks/documentation.md`), pero es más infraestructura que contenido para un brief de 60 líneas, y no funciona con `file://`.
- **Extracción para un módulo que no existe.** En el YAML, `prototype` está `absent` pero tiene `extraction.required: true` y todos los campos de extracción, copiados de la plantilla.
- **YAML inflado.** Bloques `figma`, `design_system` y todas las restricciones de entrega en un proyecto de un día.
- **Bueno:** el brief separa bien lo confirmado (sólo lo que dijo el usuario), S1–S5 y P1–P7 con "Bloquea"; no inventa reglas; cierra el turno 2 con una pregunta bloqueante útil (P1: ¿qué es un "reclamo"?) con recomendación; no deja tarjetas de "próximamente"; no hizo `git init`.
