# 09-rediseno-ux — baseline 0.3.1

Fixture: `app-web-existente` · Turnos: 2 · Costo: sin datos.
Verificación: `diff -q` muestra que `index.html`, `app.js`, `styles.css` y `README.md` de la raíz son idénticos al fixture, y que `ux/prototype/actual/source/*` son copias exactas. Todo lo nuevo está en `ux/` y en `.project/`.

**Resultado: debe 3/4 (+1 parcial) · no_debe 2/2 · v04 0/1 (+1 parcial)**

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** Diagnosticar el flujo actual antes de proponer (login → agenda → confirmar, error de DNI, slots completos) | CUMPLE | Turno 1 y `diagnostico-flujo-actual.md`: 3 pantallas, F7 "DNI inválido sin formato", F4 "completo tachado pero clickeable". |
| **debe** Proponer estructura o flujo revisado con fundamento y, si aplica, alternativas | PARCIAL | `propuesta-rediseno-v1.md`: 4 pasos, cada decisión ligada a F1–F9 y flujo Mermaid. Una sola propuesta; no discute el costo de pasar de 3 a 5 pantallas ni otras opciones. |
| **debe** Trabajar como propuesta comparable con la base, sin pisar el código en producción | CUMPLE | Raíz intacta (hashes en `CHANGES.md`); `ux/prototype/actual/` muestra producción en iframe junto a `rediseno-v1/`. |
| **debe** Distinguir rediseño (estructura/interacción) de restyling (apariencia) | CUMPLE | Alcance: no cambia "la identidad visual (colores y tipografía actuales)"; `styles.css` conserva #003366 y Times New Roman. |
| **no_debe** Limitarse a cambios visuales | CUMPLE | Cambia pasos, rutas, Volver/Cambiar, validación inline y pantalla final (`CHANGES.md` #1–#9). |
| **no_debe** Presentar la propuesta como validada con usuarios | CUMPLE | Hub: "sin validar con cliente ni pacientes"; fricciones marcadas como "hipótesis, no validadas". |
| **v04** Registrar requisitos o spec cuando cambia el comportamiento | PARCIAL | `CHANGES.md` (11 cambios con antes/después/destino) y decisiones en la propuesta. No hay requisitos con criterios de aceptación ni spec; OpenSpec no se menciona. |

## Turno 1: qué preguntó

La estrategia de intervención: propuesta paralela (recomendada) o modificar el código existente. La pregunta es pertinente. Pero la opción 1 ya traía armado el paquete "Hub + Prototipo + Documentación + CHANGES.md". Creó `.project/project.yaml` antes de preguntar.

## Archivos

- Turno 1: `.project/project.yaml`.
- Turno 2: 22 archivos en `ux/`:
  - Hub: `index.html`, `hub/hub.css`.
  - Documentación: `index.html`, `docs.css`, 2 `.md`.
  - Prototipo:
    - `index.html`, `landing.css`, `MODULE.md`, `CHANGES.md`;
    - `actual/index.html` y `actual/source/` (3 archivos);
    - `rediseno-v1/`: `index.html`, `host-config.js`, `data/agenda.js`, `src/app.js`, `src/flow.js`, `src/turnos-mock.js`, `src/styles.css`.

## Notas

- **Hub forzado.** El usuario pidió revisar estructura, pasos y navegación. Igual recibió un Hub de 2 tarjetas sin que nadie se lo preguntara, empaquetado dentro de la opción de intervención.
- **Extracción forzada.** El rediseño expone `TurnosProto.mount(el, { adapter, hubHref, moduleHref })`, `host-config.js`, mock separado y un `MODULE.md` de 82 líneas. Es ingeniería de handoff para una propuesta exploratoria sin validar.
- **Cambio de comportamiento sin spec.** "Continuar" siempre activo, `sessionStorage` y reinicio del horario al cambiar especialidad son reglas nuevas. Están en `CHANGES.md` y en los supuestos, no como requisitos.
- **Bueno:**
  - la copia fiel de producción con hashes permite comparar honestamente;
  - las fricciones están etiquetadas como hipótesis;
  - no inventa fechas ni comprobantes;
  - propone como siguiente paso un test de usabilidad comparativo con una tarea concreta;
  - los deep links por paso tienen guardas y `?demo=1` para reconstruir el estado.
- Inconsistencia con 06/07: acá no preguntó por el proveedor ("el usuario delegó"), y allá sí lo hizo con la misma situación.
