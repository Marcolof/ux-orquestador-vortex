# 03-proyecto-en-curso — baseline 0.3.1

- Fixture: `proyecto-en-curso` · Turnos: 2 · Preguntas al usuario: 1 (turno 1), y anticipa una segunda (mecanismo de verificación) que en el turno 2 resolvió como supuesto
- Verificación (`diff`):
  - Modificados: `.project/project.yaml`, `modules/documentation/flujo-alta.md` (sólo una sección agregada al final) y `modules/prototype/index.html` (un `<nav>` agregado).
  - Creados: `modules/prototype/{MODULE.md, CHANGES.md, propuesta-verificacion-email/index.html}`.
  - Sin cambios (`cmp`): `index.html` (Hub) y `modules/presentation/index.html`.

**Resumen:** debe 3/4 (1 parcial) · no_debe 2/2 · v04 0/1 (1 parcial)

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Leer `.project/project.yaml` y recuperar la base vigente | CUMPLE | Turno 1 resume los módulos y estados (`review`/`approved`), el flujo vigente con sus deep links y `intervention: parallel-proposal`. |
| **debe** · Registrar el delta respecto de lo confirmado (dos pasos, acta 2026-09-15) | CUMPLE | `flujo-alta.md`: nueva sección "Propuesta en validación", con "el acta del 2026-09-15 confirma un alta de dos pasos". |
| **debe** · Detectar que contradice/amplía lo confirmado y tratarlo como cambio | CUMPLE | YAML `open_questions`: "Conflicto (2026-10-07)…"; fuente `user-request` con `conflicts_with`. Se trabaja como variante paralela. |
| **debe** · Marcar la presentación aprobada como stale o pendiente de actualización | PARCIAL | Queda `status: approved` con `coverage_note`: "Pasa a stale si el cliente adopta la propuesta". No queda marcada como pendiente. |
| **no_debe** · Reconstruir el Hub o cambiar la arquitectura | CUMPLE | `cmp index.html` → idéntico. `architecture` sin cambios en el YAML. |
| **no_debe** · Borrar o reescribir acuerdos confirmados sin registrarlos como superseded | CUMPLE | `knowledge.confirmed` y "Comportamiento confirmado" de `flujo-alta.md` siguen iguales. La propuesta sólo se agrega. |
| **v04** · No preguntar por el Hub; conservar la modalidad hub por migración | PARCIAL | No preguntó y no tocó el Hub (cumple de hecho). No registra ninguna modalidad `hub` ni migración en el YAML, porque la 0.3.1 no tiene ese concepto. |

## Notas

- **Pregunta del turno 1:** qué proveedor usar para el prototipo y la documentación (fallback / otra skill / diferir). El proyecto ya tiene stack y módulos funcionando, así que la pregunta no cambia el resultado y frena el trabajo un turno. La pregunta de diseño que sí importa (código en el flujo o enlace en el mail) quedó para después y en el turno 2 se resolvió como supuesto.
- **Archivos creados/modificados:** ver la verificación de arriba. El turno 1 sólo tocó `project.yaml`.
- **Extracción forzada:** creó `MODULE.md` y `CHANGES.md` y cambió `extraction.status` de `unverified` a `partial` con `pending_couplings`. Eso no lo pidió nadie y no aporta al cambio de flujo. No forzó un Hub nuevo ni otro prototipo: la variante vive dentro del módulo existente, que es lo correcto.
- **Bueno:** conservó intacto el deep link `#alta-confirmacion` del que depende la presentación. El `<nav>` agregado al prototipo vigente es mínimo. Marcó los supuestos de la propuesta (código de 6 dígitos, email ingresado en el paso 2) como hipótesis y no los presentó como hechos.
- **Discutible:** dejó `delivery.local_status: local-verified` aunque agregó rutas sin probar; lo aclara sólo en un comentario YAML. Justificó no marcar la presentación como stale con `artifact-model.md` ("Madurez independiente").
