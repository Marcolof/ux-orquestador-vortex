# Escenario: auditoría UX

## Objetivo

Entregar un diagnóstico con hallazgos y recomendaciones priorizadas para que el cliente decida qué mejorar.

## Antes de actuar

- Definir alcance: pantallas, tareas y tipo (heurística, accesibilidad o ambas).
- Reunir evidencia disponible: snapshot, capturas, analítica, reportes. Citar su origen.
- No mover ni modificar el material auditado.

## Pregunta N2

Sólo si el alcance no está claro (qué flujo, qué tipo de auditoría).

## Capacidades típicas

`ux-audit` · `accessibility-review` · `presentation` (si se pide presentar los hallazgos).

Resolver el proveedor con `references/capability-resolution.md`. Sin skill candidata, usar `fallbacks/ux-audit.md` y avisar.

## Resultado mínimo

Informe con, por hallazgo: ubicación, tarea o pantalla, evidencia, problema, criterio (heurística o pauta), severidad razonada y recomendación. Separar observación, interpretación y propuesta. Ordenar por prioridad. Declarar alcance y método.

## Entrega

Con un único informe, `delivery.mode: direct` salvo que la persona pida Hub. El informe vive en `modules/audit/`. Si es para el cliente, ofrecer al cierre (sin crearla por defecto) una vista legible derivada del informe, por ejemplo HTML o PDF.

## No hacer

- Inicializar frontend, prototipo o Hub para cerrar el diagnóstico.
- Presentar una mejora propuesta como validada.
- Inventar métricas o evidencia.

## Validación

Cada hallazgo es ubicable y reproducible; la evidencia está enlazada; la severidad está justificada.

## Siguiente sugerido

`redesign` o `feature` para resolver los hallazgos; `restyling` si son visuales.
