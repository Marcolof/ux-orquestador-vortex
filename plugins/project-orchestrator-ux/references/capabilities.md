# Firmas de capacidades

Cada capacidad se describe por lo que hace, no por el nombre de una skill. Sirve para reconocer, entre las skills visibles en la sesión de cada persona, cuáles pueden ejecutarla. Una skill es candidata si su descripción coincide con **qué hace** y **qué entrega**; se descarta si aparece una señal de descarte.

## Capacidades con proveedor externo posible

| Capacidad | Qué hace | Qué entrega | Señales de candidata | Señales de descarte | Respaldo |
|---|---|---|---|---|---|
| `ux-audit` | evalúa la usabilidad de una interfaz existente | informe de hallazgos con severidad y recomendaciones | auditar, evaluación heurística, revisión de usabilidad, Nielsen | sólo genera UI nueva; auditoría de código o seguridad | `fallbacks/ux-audit.md` |
| `accessibility-review` | revisa accesibilidad contra pautas | problemas reproducibles por pauta y recomendaciones | accesibilidad, WCAG, a11y, contraste | sólo corrige código sin informe | `fallbacks/ux-audit.md` (modo accesibilidad) |
| `research-planning` | planifica una investigación | preguntas, método, muestra, guion | plan de investigación, guion de entrevista, protocolo | encuestas de marketing sin objetivo UX | `fallbacks/research.md` |
| `research-synthesis` | sintetiza evidencia cualitativa o cuantitativa | hallazgos con citas y fuentes, recomendaciones | síntesis, affinity, insights, análisis de entrevistas | resume sin trazabilidad de fuentes | `fallbacks/research.md` |
| `usability-test-planning` | prepara un test con usuarios | tareas, criterios de éxito, guion, materiales | test de usabilidad, tareas, moderación | testing de software automatizado | `fallbacks/usability-test.md` |
| `prototype` | construye una experiencia navegable | pantallas interactivas | prototipo, maqueta navegable, mockup interactivo, UI | sólo imágenes estáticas cuando se necesita interacción | `fallbacks/prototype.md` |
| `navigation-flow` | representa recorridos y estados | diagrama de flujo navegable | flujo, user flow, diagrama, mapa de navegación | diagramas de arquitectura técnica | `fallbacks/navigation-flow.md` |
| `presentation` | comunica una propuesta o resultados | deck o presentación navegable | presentación, deck, slides | genera sólo un formato que el proyecto no usa | `fallbacks/presentation.md` |
| `documentation` | redacta documentación para personas | documentos legibles o descargables | documentación, documento funcional, manual | sólo documentación de API | `fallbacks/documentation.md` |
| `design-tokens` | extrae o define tokens visuales | tokens trazables | tokens, paleta, tipografía, variables de diseño | — | `fallbacks/design-system.md` |
| `component-book` | documenta componentes reales | catálogo de componentes y estados | componentes, librería, storybook, component book | genera componentes nuevos sin inventario | `fallbacks/component-book.md` |
| `handoff` | prepara la entrega a desarrollo | handoff con requisitos y estados | handoff, specs para desarrollo | — | `fallbacks/handoff.md` |
| `openspec-setup` | instala o inicializa OpenSpec | OpenSpec operativo en el proyecto | OpenSpec, instalar, inicializar, `/opsx` | — | `references/tool-setup.md` |
| `openspec-specification` | especifica comportamiento con OpenSpec | change/specs de OpenSpec | OpenSpec, spec.md, change | — | `fallbacks/openspec.md` |
| `figma-read` | lee diseños de Figma | contexto, capturas, variables | Figma, leer diseño, design context | — | sin respaldo: pedir capturas o exportes |
| `figma-sync` | escribe o actualiza Figma | Figma actualizado | Figma, crear en Figma, sincronizar | — | `fallbacks/figma-sync.md` (plan del delta) |

## Capacidades internas

Las ejecuta el Orchestrator con sus propias reglas; una skill externa puede ayudar en una parte, pero no reemplaza estas reglas:

`project-bootstrap`, `repository-import`, `source-import`, `prototype-extraction`, `responsive-design`, `deep-linking`, `hub`, `publish`.

- `project-bootstrap`, `repository-import`, `source-import` → `project-bootstrap.md`, `source-strategy.md`.
- `prototype-extraction` → `prototype-extraction-contract.md`.
- `responsive-design`, `deep-linking` → `frontend-strategy.md`.
- `hub` → `workspace-architecture.md` y `fallbacks/hub.md`.
- `publish` → `external-policy.md`; no hay respaldo genérico.

## Ampliar el catálogo

Si un pedido no encaja en ninguna capacidad, describir una nueva con las mismas columnas antes de buscar proveedor y registrarla en `project.yaml` (`capabilities.<id>.signature`).
