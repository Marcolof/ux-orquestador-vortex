# Respaldo: auditoría UX

Usar cuando no hay una skill compatible para `ux-audit` o `accessibility-review`. Es un procedimiento mínimo, no un sustituto de una metodología especializada.

## Alcance y método

1. Definir pantallas, tareas y tipo de revisión: heurística (por ejemplo, las 10 heurísticas de Nielsen), accesibilidad (WCAG 2.2 nivel AA como referencia) o ambas.
2. Declarar el método y sus límites: revisión experta sobre snapshot, capturas o producto; sin usuarios reales salvo que haya evidencia de sesiones.
3. Reunir la evidencia disponible (analítica, reportes, tickets) y citarla con su fuente.

## Por hallazgo

| Campo | Contenido |
|---|---|
| Id | H1, H2… |
| Ubicación | pantalla, componente, paso de la tarea; archivo o captura |
| Observación | qué se ve, reproducible |
| Criterio | heurística o pauta incumplida |
| Interpretación | por qué afecta a la persona usuaria |
| Evidencia | archivo, línea, captura o dato con su fuente |
| Severidad | 0–4 con una frase de justificación (frecuencia, impacto, persistencia) |
| Recomendación | qué cambiar, sin presentarlo como validado |
| Tipo de cambio | visual, contenido, funcional o técnico |

## Informe

- resumen ejecutivo con los hallazgos de mayor prioridad y la decisión que se pide al cliente;
- alcance, método y limitaciones;
- hallazgos ordenados por severidad;
- recomendaciones agrupadas y, si sirve, matriz impacto/esfuerzo;
- contradicciones entre fuentes registradas sin resolverlas en silencio.

Guardar en `modules/audit/` en Markdown (o el formato que use el proyecto). Si hace falta una vista para el cliente, derivarla de esa fuente.

## Accesibilidad

Para cada problema: pauta, cómo reproducirlo, quién se ve afectado y recomendación. Declarar qué se verificó (por ejemplo, contraste calculado, estructura del código) y qué no (lectores de pantalla, navegación por teclado real) si no se probó.

## No hacer

No crear prototipo ni Hub para cerrar la auditoría. No inventar métricas. No modificar el material auditado.
