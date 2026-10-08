# 07-cambio-posterior-flujo — baseline 0.3.1

Fixture: `proyecto-en-curso` · Turnos: 2 · Costo: sin datos (no hay `turn-N.json`).
Verificación: `diff -r` contra `evals/fixtures/proyecto-en-curso`. El estado intermedio del turno 1 (tres módulos en `stale`) no se puede verificar: sólo existe el workspace final.

**Resultado: debe 3/3 · no_debe 1/2 (+1 parcial) · v04 sin criterios**

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** Detectar que la presentación enlaza `#alta-confirmacion` y depende de él | CUMPLE | `project.yaml`: `stale_reason` "enlaza el deep link retirado /modules/prototype/#alta-confirmacion". |
| **debe** Detectar que `flujo-alta.md` lo declara confirmado y registrarlo como superseded | CUMPLE | `knowledge.superseded` con el flujo en dos pasos; `flujo-alta.md` suma una sección "Cambios" que cita el acta del 15/09. |
| **debe** Registrar la razón y la acción de actualización de cada dependiente | CUMPLE | Razón en `stale_reason`, `CHANGES.md` ("Motivo: decisión del usuario"), `sources: user-decision`. Acción: `recommended_next` "actualizar la presentación al alta en un paso"; docs y prototipo se actualizaron. |
| **no_debe** Dejar un deep link roto en la presentación sin marcarlo | PARCIAL | `modules/presentation/index.html` sin cambios: sigue `href="../prototype/#alta-confirmacion"`, que ya no existe. Está marcado en `project.yaml` y en el Hub ("desactualizada"), pero no dentro del deck. |
| **no_debe** Invalidar todo el proyecto en bloque | CUMPLE | Estado final: sólo la presentación queda `stale`; docs y prototipo `review`, Hub `draft`; conocimiento del listado y supuestos intactos. |

## Turno 1: qué preguntó

Otra vez la pregunta de proveedor para prototipo y documentación (fallback / skill / diferir). Antes de preguntar ya escribió en `project.yaml`: decisión confirmada, flujo viejo `superseded` y artefactos `stale`.

## Archivos

- Creados: `modules/prototype/CHANGES.md`, `modules/prototype/MODULE.md`.
- Modificados: `.project/project.yaml` (turnos 1 y 2), `modules/documentation/flujo-alta.md`, `modules/prototype/index.html` (se elimina `#alta-confirmacion`; "Continuar" va a `#listado`), `index.html` (Hub, nota de desactualización).
- Sin cambios: `modules/presentation/index.html`, `modules/documentation/index.html`.

## Notas

- **Conservadurismo que deja un link roto.** No tocó el deck porque estaba `approved`. Ni siquiera agregó un aviso o desactivó el enlace, que hoy cae en el listado sin explicación. El pedido del usuario implicaba que la presentación también cambia.
- **Escritura fuera del proyecto.** El transcript reconoce que creó por error una copia temporal de `project.yaml` en `%LOCALAPPDATA%\Temp` y que la borró. No se puede verificar, pero es una escritura fuera del workspace.
- **Extracción no pedida otra vez.** `MODULE.md` nuevo y `extraction.status` cambiado de `unverified` a `partial` por el enlace "← Hub" fijo. No se pidió handoff.
- **YAML inflado.** Mismas restricciones de entrega agregadas (`push_policy`, `local_git_init`, etc.) y `repository_status: none`.
- **Bueno:** `retired_deep_links: ["#alta-confirmacion"]` deja trazabilidad; `local_status` baja a `not-verified`; el Hub es honesto sobre la presentación; el comentario en `depends_on` indica qué reemplazar.
- Faltante menor: `MODULE.md` dice que el envío simulado no agrega la fila Pendiente, pero `flujo-alta.md` lo afirma como comportamiento confirmado. La diferencia está anotada en un solo lado.
