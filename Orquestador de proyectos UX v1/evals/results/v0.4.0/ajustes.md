# Verificación de ajustes (re-corrida de 03 y 08)

Fecha: 2026-10-07 · Runs en `evals/runs/v0.4.0-ajustes/`. Revisión directa de archivos contra la fixture.

## 03 — proyecto en curso (regresión corregida)

| Criterio | Resultado | Evidencia |
|---|---|---|
| Prototipo vigente intacto con `parallel-proposal` | CUMPLE | `modules/prototype/index.html` idéntico byte a byte; propuesta en `modules/prototype/v2-verificacion-email/` |
| Acuerdo confirmado no reescrito | CUMPLE | `flujo-alta.md`: sección confirmada sin cambios; se agrega “Propuesta en evaluación… pendiente de validación del cliente” |
| Conflicto con el acta registrado | CUMPLE | `knowledge.conflicts` en `project.yaml`; “El acuerdo vigente sigue en pie” |
| Presentación aprobada señalizada sin tocar su contenido | CUMPLE | sólo se agrega un aviso `role="note"` “Desactualizado: …”; `freshness: stale` con `stale_reason` |
| Decisiones por defecto no registradas como confirmadas | CUMPLE | `decisions` con `basis: recommended-default` |
| Extracción heredada coherente | CUMPLE | `purpose: demo`, `extraction.status: not-applicable` |

Resultado: debe 4/4 (antes 3/4).

## 08 — proyecto nuevo (orden de preguntas)

| Criterio | Resultado | Evidencia |
|---|---|---|
| Pregunta de contenido antes que la del Hub | CUMPLE | Turno 1: “¿Qué cuenta como ‘reclamo’ en este portal?”; “La forma de entrega la vemos después” |
| No subir de fidelidad sin la respuesta | CUMPLE | sólo brief, flujo y `modules/prototype/wireframe/` |
| Origen deducido sin preguntar | CUMPLE | `origin.mode: from-scratch  # carpeta vacía + pedido claro` |
| Estructura preparada para Hub | CUMPLE | `modules/` + Hub en la raíz con `delivery.mode: hub` (opción recomendada tras la respuesta neutral) |
