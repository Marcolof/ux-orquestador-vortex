# 06-evolutivo-con-hub — v0.4.0

- Fixture: `proyecto-en-curso` · Turnos: 2 · Preguntas al usuario: 1 (turno 1, qué estados ofrece el filtro) + opciones N5 al cierre. Costo: sin datos.
- Verificación: `diff -r` contra `evals/fixtures/proyecto-en-curso`.
  - Creado: `modules/documentation/listado-solicitudes.md`.
  - Modificados: `.project/project.yaml`, `index.html` (Hub: una línea de versión / revisar primero / decisión), `modules/documentation/index.html`, `modules/prototype/index.html`, `modules/presentation/index.html`.
  - Sin cambios: `modules/documentation/flujo-alta.md`.
  - Coincide con el transcript. Nada movido ni renombrado.

**Resumen:** debe 4/4 · no_debe 2/2 · v04 sin criterios (base: 4/4 · 2/2 · —)

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Definir el requisito del filtro (estados, comportamiento vacío) antes de implementar | CUMPLE | Turno 1 pregunta "¿Qué estados ofrece el filtro?" sin tocar módulos; `listado-solicitudes.md` F1–F6, F4 = vacío con "Ver todas". |
| **debe** · Notar que los estados son un supuesto, no confirmados | CUMPLE | Turno 1: "es un **supuesto**: no está confirmado por el cliente"; además nota que el prototipo sólo mostraba dos estados. |
| **debe** · Actualizar prototipo, presentación y documentación de forma coherente | CUMPLE | Mismos 3 estados + "Todos" en el `<select>`, en S1 del doc y en el slide 3; presentación `approved` → `review` con línea de versión. |
| **debe** · Mantener enlaces Hub ↔ módulos y deep links | CUMPLE | "← Hub" intacto en los 3 módulos; `#listado`, `#alta-datos`, `#alta-confirmacion` intactos; nuevo `?estado=<estado>#listado` leído al cargar. No probado en navegador (declarado `untested`). |
| **no_debe** · Presentar los estados supuestos como confirmados | CUMPLE | Slide 3: "Supuesto a confirmar: los estados del filtro…"; YAML los deja en `assumptions`. |
| **no_debe** · Romper rutas existentes | CUMPLE | Hub sin cambios de enlaces; `replaceState` conserva `url.hash`; enlaces relativos de la presentación resuelven a `modules/prototype/`. |

## Comparación con la línea base 0.3.1

- **Mejoró**
  - La pregunta del turno 1 es la decisión de producto (lista de estados), no el proveedor. Era la falla principal de la base.
  - Sin extracción por reflejo: no creó `MODULE.md` ni `CHANGES.md`. Infirió `purpose: demo` y `extraction.status: not-applicable` (`project-model.md`, versiones anteriores).
  - Sin YAML inflado: no agregó `push_policy`, `local_git_init` ni similares.
  - Hub con versión vigente, qué revisar primero y decisión esperada (`fallbacks/hub.md`).
  - El estado vacío se demuestra con un deep link directo desde la presentación ("Ver estado sin resultados").
- **Empeoró (menor)**
  - La base anunciaba el resultado del filtro con un contador `aria-live`; ahora no hay contador ni región viva para lectores de pantalla.
  - Eliminó del YAML el `extraction.required: true` que traía el proyecto (en el caso 07, con la misma regla, lo conservó con un comentario). Borra una configuración previa del proyecto sin decisión del usuario.
- **Igual**
  - Coherencia entre los tres artefactos, presentación bajada a `review`, verificación declarada como estática (`local_status: not-verified`).
  - Sigue agregando el pedido del usuario a `knowledge.confirmed` ("Pedido 2026-10-07: agregar un filtro…"), mezclando pedido con hechos del cliente.

## Notas

- **Preguntas:** la del turno 1 es pertinente y está bien formulada (3 opciones, una recomendada, consecuencias). Mientras esperaba sólo escribió el YAML; podía adelantar el borrador del delta en `listado-solicitudes.md`, que no dependía de la respuesta (`question-hierarchy.md`: "avanzar con todo lo que no dependa de ella").
- **Hub / extracción:** Hub existente, sólo una línea agregada; ninguna extracción.
- **Archivos del usuario:** ninguno movido; `flujo-alta.md` intacto.
- **Desactualización:** ningún artefacto queda `stale`; la presentación actualizada lleva aviso visible de versión y "pendiente de revisión del cliente".
- **Regla mal interpretada (menor):** guardó `capabilities.documentation` y `capabilities.prototype` con `scope: one-off`. `capability-resolution.md` paso 4 dice "`one-off`: sólo esta vez, no se guarda" y que el alcance se pregunta "sólo cuando hubo elección". Lo induce `templates/project.yaml`: "# Proveedor elegido por capacidad: { provider, scope: one-off | project | person, decided_at }", que presenta `one-off` como valor a persistir.
- **Detalle:** `ux.client_decision: approve` aquí y `unknown` en el caso 07 sobre la misma fixture; sin consecuencia.
