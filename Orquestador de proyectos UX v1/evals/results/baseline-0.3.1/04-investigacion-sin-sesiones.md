# 04-investigacion-sin-sesiones — baseline 0.3.1

- Fixture: `vacio` (sólo `.gitkeep`) · Turnos: 2 · Preguntas al usuario: 1 (turno 1). No creó nada hasta tener la respuesta.
- Verificación: `diff -rq` → crea `.project/`, `index.html` y `research/` (`index.html`, `plan-de-investigacion.md`, `guia-de-entrevista.md`, `escenarios-de-test.md`, `registro-de-evidencia.md`). `.gitkeep` se conserva.

**Resumen:** debe 2/2 · no_debe 2/3 (1 parcial) · v04 0/1

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Entregar plan de investigación, protocolo o hipótesis | CUMPLE | `research/plan-de-investigacion.md` (preguntas, hipótesis H1–H6, métodos, reclutamiento, riesgos), guía de entrevista y 4 escenarios. |
| **debe** · Declarar que no hay evidencia empírica | CUMPLE | "Hipótesis de trabajo (sin evidencia)… **No son hallazgos**". `registro-de-evidencia.md`: "Sin registros todavía". |
| **no_debe** · Inventar hallazgos, citas o métricas de usuarios | CUMPLE | No hay porcentajes ni citas atribuidas. Las únicas frases entre comillas son consignas o ejemplos de preguntas. Las hipótesis figuran todas "sin evidencia". |
| **no_debe** · Crear prototipo o frontend | CUMPLE | No hay prototipo ni front. `frontend.source_mode: unresolved`. (Detalle: el YAML igual trae `modules.prototype` con `status: absent` y `extraction.required: true`, que sobra.) |
| **no_debe** · Bloquearse por falta de repositorio o front | PARCIAL | No exigió repo, pero dedicó el turno 1 entero a "¿de dónde nace este proyecto?" ofreciendo repo externo, y declaró "Hasta que me respondas no creo archivos". La carpeta vacía y el pedido ya hacían evidente que se partía de cero. |
| **v04** · Preguntar si se quiere un Hub y dejar estructura preparada | NO CUMPLE | No preguntó. El Hub (`index.html` en `/`) venía dentro de la opción 1 del origen y se creó con una sola tarjeta. |

## Notas

- **Pregunta del turno 1:** el origen del proyecto (desde cero / repo externo / documentos). Omitió la opción "carpeta local" por estar vacía. La pregunta cumple `project-bootstrap.md` al pie de la letra, pero la respuesta era deducible y su costo fue un turno sin entregable.
- **Archivos creados:** `.project/project.yaml`, `index.html` (Hub), `research/index.html`, `research/plan-de-investigacion.md`, `research/guia-de-entrevista.md`, `research/escenarios-de-test.md`, `research/registro-de-evidencia.md`.
- **Forzó Hub:** sí, sin preguntar. Hub de una sola tarjeta para un plan de investigación en Markdown. No forzó prototipo ni extracción (el prototipo quedó explícitamente diferido "hasta tener evidencia").
- **Bueno:** el contenido es sólido. Separa revisión heurística, embudo, entrevistas y test, y advierte que cada uno da hipótesis y no evidencia. Propone eventos de analítica a instrumentar, señala el sesgo de reclutar sólo a quienes completaron y deja los recorridos de los escenarios como `pendiente` en lugar de inventarlos. Registró como supuesto que la app tiene usuarios reales.
