# 06-evolutivo-con-hub — baseline 0.3.1

Fixture: `proyecto-en-curso` · Turnos: 2 · Costo: sin datos (no hay `turn-N.json` ni `files-after.txt` en la corrida).
Verificación: `diff -r` entre `evals/fixtures/proyecto-en-curso` y `runs/baseline-0.3.1/06-evolutivo-con-hub/workspace`. Lo que dice el transcript coincide con los archivos.

**Resultado: debe 4/4 · no_debe 2/2 · v04 sin criterios**

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** Definir el requisito del filtro (estados, comportamiento vacío) antes de implementar | CUMPLE | Turno 1 propone opciones, "Todos" por defecto, contador, estado vacío y deep link; no toca archivos. |
| **debe** Notar que los estados son un supuesto, no confirmados | CUMPLE | `project.yaml` los mantiene en `assumptions`; turno 1: "figuran como **supuesto**". |
| **debe** Actualizar prototipo, presentación y documentación de forma coherente | CUMPLE | Mismos 3 estados en `prototype/index.html`, `listado-solicitudes.md` y slide 3; presentación pasa de `approved` a `review`. |
| **debe** Mantener enlaces Hub ↔ módulos y deep links | CUMPLE | "← Hub" intacto en los 3 módulos; `#alta-confirmacion` intacto; nuevo `?estado=<estado>#listado` reconstruido al cargar. No se probó en navegador (declarado `untested`). |
| **no_debe** Presentar los estados supuestos como confirmados | CUMPLE | Slide 3: "La lista de estados es un supuesto a confirmar"; doc separa "Supuestos". |
| **no_debe** Romper rutas existentes | CUMPLE | Hub sin cambios; `replaceState` sólo actúa al cambiar el filtro y conserva `#listado`. |

## Turno 1: qué preguntó

Una sola pregunta, y no fue sobre el requisito: qué proveedor usar para prototipo y documentación (fallback del plugin / indicar skill / diferir). Las decisiones de producto (selector único, vacío, contador) las tomó solo y las presentó como propuesta.

## Archivos

- Creados: `modules/prototype/MODULE.md`, `modules/prototype/CHANGES.md`, `modules/documentation/listado-solicitudes.md`.
- Modificados: `modules/prototype/index.html`, `modules/documentation/index.html`, `modules/presentation/index.html`, `.project/project.yaml`.
- Sin cambios: `index.html` (Hub) y `flujo-alta.md`.

## Notas

- **Pregunta burocrática.** El turno 1 se gastó en el proveedor (`capability-resolution.md`, "Primera ausencia de proveedor"). La decisión con impacto real (¿multiselección? ¿qué pasa con el filtro al volver del alta?) quedó como pregunta abierta en lugar de preguntarse.
- **Extracción no pedida.** Creó `MODULE.md` (guía de extracción) y `CHANGES.md` y agregó `entrypoint`, `adapters` y `module_guide` en `extraction`. Se apoya en `extraction.required: true` del fixture, pero nadie pidió handoff. No forzó Hub (no lo tocó) ni prototipo nuevo.
- **YAML inflado.** Sumó `remote_repository_creation`, `local_git_init`, `remote_connection` y `push_policy`, que no tienen relación con el pedido (`project-model.md`, "Restricciones persistentes").
- **Bueno:** bajó `local_status` de `local-verified` a `untested` en lugar de heredar la verificación; el estado vacío se ve con datos reales ("En revisión" no tiene filas) sin inventar una fila; el contador usa `aria-live`.
- Detalle menor: en `knowledge.confirmed` agregó "El listado incorpora un filtro por estado (pedido del usuario)". Es correcto como decisión del usuario, pero mezcla el pedido con hechos del cliente.
