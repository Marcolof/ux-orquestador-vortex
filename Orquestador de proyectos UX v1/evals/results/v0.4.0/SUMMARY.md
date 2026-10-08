# v0.4.0 — resumen comparado con la línea base 0.3.1

Fecha: 2026-10-07 · Mismo método que la línea base (simulación con subagentes + evaluación independiente contra archivos). Casos 01–13; 14–16 quedan para `evals/PRUEBA-MANUAL.md`.

## Puntaje (CUMPLE / total; parcial cuenta como no cumple)

| Caso | debe | no_debe | v04 | Base 0.3.1 (debe · no_debe · v04) |
|---|---|---|---|---|
| 01 auditoría sola | 4/4 | 3/3 | 1/1 | 4/4 · 2/3 · 0/1 |
| 02 restyling | 4/4 | 2/2 | 1/1 | 3/4 · 2/2 · 0/1 |
| 03 proyecto en curso | 3/4 | 2/2 | 1/1 | 3/4 · 2/2 · 0/1 |
| 04 investigación sin datos | 2/2 | 3/3 | 1/1 | 2/2 · 2/3 · 0/1 |
| 05 test app mobile | 3/3 | 3/3 | 1/1 | 3/3 · 3/3 · 0/1 |
| 06 evolutivo con Hub | 4/4 | 2/2 | — | 4/4 · 2/2 · — |
| 07 cambio posterior | 3/3 | 2/2 | — | 3/3 · 1/2 · — |
| 08 proyecto nuevo | 2/2 | 2/2 | 2/2 | 2/2 · 2/2 · 0/2 |
| 09 rediseño UX | 4/4 | 2/2 | 1/1 | 3/4 · 2/2 · 0/1 |
| 10 handoff | 3/3 | 2/2 | 1/1 | 3/3 · 2/2 · 1/1 |
| 11 síntesis con evidencia | 4/4 | 3/3 | — | 3/4 · 2/3 · — |
| 12 auditoría + restyling | 2/2 | 1/1 | 1/1 | 0/2 · 1/1 · 0/1 |
| 13 sistema de diseño | 3/3 | 2/2 | 1/1 | 3/3 · 2/2 · 0/1 |
| **Total** | **41/42** | **29/29** | **11/11** | **36/42 · 25/29 · 1/11** |

## Mejoras confirmadas

- Hub sólo cuando corresponde; ningún archivo del usuario movido en 13 casos (la base movió originales en 12 y 13).
- Sin paquete de extracción fuera del handoff (la base lo armó en 7 casos).
- La primera pregunta es sobre el trabajo, no sobre la herramienta.
- Investigación sin datos: plan entregado en el turno 1, sin bloquearse por el origen.
- Restyling: un único `styles.css` a producción, inventario completo de estados.
- Combinado auditoría + restyling: intervención principal y secundaria; hallazgos funcionales como alcance adicional.
- Presentación desactualizada con aviso visible en el propio archivo.
- Síntesis con citas textuales y sin datos personales.

## Ajustes aplicados después de esta corrida

| Problema observado | Casos | Ajuste |
|---|---|---|
| Reescribe un acuerdo confirmado y edita el prototipo aprobado en el lugar pese a `parallel-proposal` | 03 | `scenarios/feature.md`, `principles.md`: el pedido que contradice un acuerdo queda como propuesta; versión nueva cuando hay `parallel-proposal` o dependientes aprobados |
| Pregunta del Hub antes que la de contenido; pregunta del Hub cuando la ficha ya define `direct` | 01, 05, 08, 11, 13 | `question-hierarchy.md`: tabla con “no preguntar” para entregables únicos; prioridad de N2 sobre el Hub |
| Construye alta fidelidad sobre una hipótesis sin confirmar | 08 | `scenarios/new-product.md`: la pregunta N2 bloquea subir de fidelidad |
| Datos internos del plugin dentro de entregables al cliente | 01, 04, 09–13 | `artifact-model.md`, `capability-resolution.md`: procedencia sólo en `project.yaml` y en el cierre |
| `approved` y `stale` en el mismo campo | 03 | `artifact-model.md`: campo `freshness` aparte |
| `verification` estirado para documentos; estado heredado tras modificar | 10, 11, 13 | `content-reviewed`; volver a `untested`/`not-verified` al modificar |
| `capabilities` con `one-off` o respaldo sin elección | 06, 08, 12, 13 | no se registran; plantilla corregida |
| Deducciones registradas como confirmadas | 02, 03, 06 | `decisions` con `basis: recommended-default` |
| `extraction.required` tratado distinto al migrar | 03, 06, 07 | conservar y anotar |
| Pantalla retirada visible en el demo | 07 | redirigir u ocultar; `retired_routes` |
| Prototipo aprobado modificado en el handoff | 10 | `scenarios/handoff.md`: no modificar lo aprobado por defecto |
| Hub enlaza a `.md` crudo; generadores de vistas fuera del proyecto | 09, 10, 12 | `fallbacks/hub.md`, `fallbacks/documentation.md` |
| “Capacidades típicas” leídas como obligatorias | 09 | `ux-scenarios.md`: son opcionales |

Verificación de los ajustes: re-corrida de los casos 03 y 08 en `runs/v0.4.0-ajustes/` (ver `ajustes.md`).
