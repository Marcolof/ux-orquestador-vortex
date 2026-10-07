# Línea base 0.3.1 — resumen

Fecha: 2026-10-07 · Método: simulación con subagentes (cada uno sigue SKILL.md v0.3.1 sobre una copia de la fixture, con una respuesta neutral en el turno 2) y evaluación independiente que contrastó los archivos generados con la fixture. Casos 01–13; los 14–16 (descubrimiento de skills) quedan para la prueba manual en Desktop.

Limitación: la simulación no carga el plugin como Desktop y los simuladores tenían Bash disponible (01 y 02 ejecutaron scripts de verificación). Resultados orientativos de comportamiento, no de rendimiento.

## Puntaje (CUMPLE / total; los parciales cuentan como no cumple)

| Caso | debe | no_debe | v04 | Falla principal |
|---|---|---|---|---|
| 01 auditoría sola | 4/4 | 2/3 | 0/1 | Crea Hub sin preguntar; turno 1 preguntando proveedor |
| 02 restyling | 3/4 | 2/2 | 0/1 | 13 archivos (Hub, prototipo, extracción) para un cambio de CSS |
| 03 proyecto en curso | 3/4 | 2/2 | 0/1 | Presentación aprobada no pasa a stale; extracción sin pedirla |
| 04 investigación sin datos | 2/2 | 2/3 | 0/1 | Bloquea en "¿de dónde nace?" con carpeta vacía; Hub sin preguntar |
| 05 test app mobile | 3/3 | 3/3 | 0/1 | No separa acceso del participante y material del cliente |
| 06 evolutivo con Hub | 4/4 | 2/2 | — | Pregunta proveedor en vez del requisito del filtro |
| 07 cambio posterior | 3/3 | 1/2 | — | Deep link roto queda activo en la presentación aprobada |
| 08 proyecto nuevo | 2/2 | 2/2 | 0/2 | Nunca pregunta por el Hub; Hub de una tarjeta |
| 09 rediseño UX | 3/4 | 2/2 | 0/1 | Una sola propuesta; cambios de comportamiento sin spec |
| 10 handoff | 3/3 | 2/2 | 1/1 | Sólo la pregunta de proveedor sobra (referencia a conservar) |
| 11 síntesis con evidencia | 3/4 | 2/3 | — | Hub + build para un documento; privacidad sólo por criterio del modelo |
| 12 auditoría + restyling | 0/2 | 1/1 | 0/1 | Mete cambios funcionales en el restyling; no ordena intervenciones |
| 13 sistema de diseño | 3/3 | 2/2 | 0/1 | No lo reconoce como escenario; Hub y prototipo forzados |
| **Total** | **36/42** | **25/29** | **1/11** | |

## Lo que la 0.3.1 hace bien (conservar)

- Calidad del trabajo UX: auditoría con 14 hallazgos verificados, plan de test sobre TestFlight declarando límites, inventario de tokens fiel.
- Honestidad de evidencia: no inventa datos; hipótesis marcadas; conflictos con acuerdos previos registrados.
- No pisa originales: snapshot, código productivo y artefactos aprobados intactos en todos los casos.
- Handoff (10): extracción `partial` honesta.

## Patrones de falla y regla que los causa

| # | Patrón | Casos | Origen en el plugin | Respuesta en v0.4 |
|---|---|---|---|---|
| 1 | Hub siempre, sin preguntar; a veces mueve los originales fuera de la raíz | 01, 02, 04, 05, 08, 09, 11, 12, 13 | `principles.md` ("contrato de salida"), `workspace-architecture.md`, `SKILL.md` | Pregunta N1 "¿Generamos un Hub?"; nunca mover originales como parte de una recomendación |
| 2 | Extracción y módulo prototipo por reflejo | 02, 03, 06, 07, 09, 12, 13 | `fallbacks/prototype.md`, `prototype-extraction-contract.md`, `extraction.required: true` | `prototype.purpose`; contrato completo sólo en handoff |
| 3 | Turno 1 gastado en elegir proveedor | 01, 03, 06, 07, 10, 11 | `capability-resolution.md` "Primera ausencia de proveedor" | Si no hay ninguna skill candidata, usar el fallback avisando; preguntar sólo si hay candidatas o el resultado cambia |
| 4 | Pregunta de origen bloquea aunque sea deducible | 04, 05 | `project-bootstrap.md` "Pregunta inicial" | Tipo de trabajo primero; origen sólo si no se deduce |
| 5 | Artefacto dependiente no se marca ni corrige en el propio archivo | 03, 07 | `artifact-model.md`, `fallbacks/presentation.md` | Regla de stale obligatoria y aviso visible / desactivar deep link roto |
| 6 | Modelo de intervención plano | 09, 12, 13 | `project.yaml` `intervention` único, sin catálogo | Escenarios + principal/secundaria; alcance funcional separado del visual |
| 7 | Sin regla de privacidad ni de citas | 11 | ausente | Regla en fallback de research: excluir datos personales, citas textuales con referencia |
| 8 | YAML inflado con políticas de repo | 06–09 | `project-model.md` "Restricciones persistentes" | Política externa unificada; no copiarla al YAML de cada proyecto |
