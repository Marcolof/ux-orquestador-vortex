# Diseño v0.4.0 — Project Orchestrator UX

Estado: borrador para implementar · 2026-10-07 · Base: commit `d22c8a7` (0.3.1).

Origen: revisión crítica de `documentos externos/reporte-mejoras-orquestador-ux.docx`. El diagnóstico del reporte se verificó contra el código; la solución se simplificó.

## 1. Decisiones tomadas

| Tema | Decisión |
|---|---|
| Alcance | Ampliado con delegación: reconoce trabajos de evaluación sin forzar prototipo; ejecuta o delega en skills proveedoras e integra el resultado. |
| Hub | Se llama **Hub (portal de entregables)**. Se pregunta al iniciar un proyecto nuevo. La estructura de carpetas siempre queda lista para sumar el Hub después en monorepo. |
| Proyectos existentes | La 0.4 se usa para proyectos nuevos. Regla mínima de compatibilidad: un `project.yaml` 0.3.1 se lee como `delivery.mode: hub` y no se reestructura. |
| Distribución | ZIP instalado en Claude Desktop; respaldo en Drive. Sin marketplace remoto ni dependencias entre plugins. |
| Versionado | Git local sin remoto. Evals en `evals/` antes y después de cada versión. |

## 2. Catálogo de escenarios (9)

| Grupo | Escenario | Rol | Resultado mínimo |
|---|---|---|---|
| Construir | `new-product` (incluye discovery) | ejecuta | problema, usuarios, hipótesis, flujo, propuesta a la fidelidad útil |
| | `feature` (nueva funcionalidad o evolutivo) | ejecuta | base, delta especificado, propuesta comparable |
| | `redesign` (incluye arquitectura de información) | ejecuta | diagnóstico, estructura/flujo revisado, fundamento |
| | `restyling` | ejecuta | inventario de pantallas y estados, tokens, comparación; comportamiento preservado |
| | `design-system` | ejecuta | tokens y componentes reales, estados, relación con Figma |
| Evaluar | `audit` (heurística / accesibilidad) | delega | hallazgos con ubicación, evidencia, severidad y recomendación |
| | `research` (plan sin evidencia / síntesis con evidencia) | delega | plan o protocolo; o síntesis con procedencia y limitaciones |
| | `usability-test` | delega | tareas, guion, entorno, acceso del participante |
| Transferir | `handoff` | ejecuta | Prototype Extraction Contract + HANDOFF |

Dimensiones transversales (no son escenarios): `continuity` (new / continuation), `origin` (carpeta, repo, documentos, prompt), `delivery.mode` (hub / direct), artefactos.

Puede haber una intervención principal y secundarias (ej. restyling + audit). Un hallazgo funcional dentro de un restyling se registra como alcance adicional.

Cadenas sugeridas al cerrar (no obligatorias): audit → redesign/feature → usability-test → handoff · research → new-product → usability-test · restyling → handoff.

## 3. Jerarquía de preguntas

Regla general: inspeccionar antes de preguntar; una pregunta por vez; siempre con opciones y una recomendada; persistir la respuesta; usar el selector de opciones cuando la sesión lo ofrezca y texto como respaldo.

| Nivel | Cuándo | Preguntas | Límite |
|---|---|---|---|
| N0 · Deducir | siempre | ninguna: leer carpeta, `project.yaml`, archivos y pedido | — |
| N1 · Arranque | sólo si no hay `project.yaml` | 1. ¿Qué tipo de trabajo? → 2. ¿De dónde partimos? (sólo orígenes que apliquen) → 3. ¿Generamos un Hub? (recomendación según escenario) | máx. 3, salteando las deducidas |
| N2 · Escenario | al llegar a la acción que lo necesita | ej. restyling: ¿modificar o propuesta paralela? · feature: ¿OpenSpec o spec en Markdown? · research: ¿hay evidencia? · prototipo: ¿demo, testing o handoff? | 1 por acción |
| N3 · Proveedor / herramienta | primera vez que falta | ¿usar skill X, instalar Y o seguir con el fallback? | 1 vez por capacidad; se persiste |
| N4 · Autorización | antes de efectos | instalar, git init, commit, publicar | siempre explícita y separada |
| N5 · Cierre | al validar un hito | seguir en local / empaquetar entregables / siguiente escenario sugerido | 1 |

El tipo de trabajo va antes que el origen porque define qué orígenes importan: una investigación sin material no necesita resolver el origen del front.

Recomendación de Hub por escenario: construir → sí; evaluar → opcional (recomendado no si hay un único entregable); handoff → el existente.

## 4. Contexto: índice de lectura

Hoy cada invocación lee SKILL.md + `principles.md` + `workspace-architecture.md` + `execution-cycle.md` (~280 líneas) más `project.yaml`. No hace falta un YAML de índice adicional:

- **`project.yaml` ya es el índice de estado**: permite retomar sin redescubrir. Se agrega `ux.scenario` para saber qué cargar.
- **SKILL.md incluye un mapa de lectura** (escenario/acción → archivos). Como SKILL.md siempre se carga, el índice no cuesta lecturas extra.
- **Lecturas obligatorias**: sólo `principles.md` y `execution-cycle.md`. `workspace-architecture.md` pasa a leerse sólo con `delivery.mode: hub` o front web.
- **Una ficha corta por escenario** (`scenarios/<id>.md`, ~30 líneas): resultado mínimo, preguntas N2, capacidades, validación y cierre. Se lee sólo la del escenario activo.
- **Políticas de repo/Vercel unificadas** en una referencia; los demás archivos la citan en una línea.

## 5. Descubrimiento de skills proveedoras

Hechos verificados (docs oficiales de skills): el modelo sólo ve nombre + `description` + `when_to_use`, truncados a 1.536 caracteres; `disable-model-invocation: true` saca la skill del listado; `user-invocable: false` la oculta del menú `/` pero el modelo la ve; las skills de plugin se nombran `plugin:skill`; `${CLAUDE_PLUGIN_ROOT}` y `${CLAUDE_SKILL_DIR}` se sustituyen en el contenido.

### Principio: diseñado para cualquier persona

El plugin **no incluye skills proveedoras** ni nombra skills concretas. Cada persona tiene instaladas otras skills (o ninguna); el Orchestrator trabaja con lo que encuentre en la sesión de quien lo usa. El plugin sólo aporta su skill de entrada (`/ux-orchestrate`), referencias y fallbacks (procedimientos en Markdown, no skills).

### Resolución de un proveedor

1. **Preferencia guardada**, de lo más específico a lo más general:
   - proyecto: `.project/project.yaml` → `capabilities.<cap>`;
   - persona: `${CLAUDE_PLUGIN_DATA}/preferences.yaml` → elecciones que la persona marcó como "usar siempre", válidas en todos sus proyectos.
   Si la skill guardada ya no está visible, se avisa y se vuelve a resolver.
2. **Búsqueda en el listado de skills visibles** usando la **firma de la capacidad** definida en `references/capabilities.md`: qué trabajo hace, qué entrega, señales que la identifican y señales que la descartan. Ejemplo `presentation`: genera deck/slides/presentación navegable; descarta generadores de un formato que el proyecto no usa.
3. **Clasificar candidatas**: `compatible`, `parcial` (hace parte del trabajo o en otro formato) o `no compatible`. No se adivina por el nombre: se lee la descripción y, si hace falta, el contenido de la skill antes de elegir.
4. **Decidir**:
   - 0 candidatas → fallback del plugin, avisando qué no se encontró y que puede instalar una skill para ese trabajo;
   - 1 compatible → proponerla, confirmar la primera vez y guardar;
   - 2 o más que parecen hacer lo mismo → **preguntar cuál usar**, mostrando para cada una en una línea qué hace y en qué se diferencia, más la opción fallback; recomendar una si hay motivo.
5. **Guardar** la elección con alcance: sólo esta vez / este proyecto / siempre (persona).

Skills con `disable-model-invocation: true` no aparecen en el listado. Si la persona menciona una skill que el Orchestrator no ve, se le explica y se le pide ejecutarla manualmente, indicando cómo retomar.

### Contrato al delegar

Como las skills no fueron escritas para el Orchestrator, el contrato lo impone él al invocarlas: resultado esperado, ruta de destino dentro del módulo, restricciones (no crear un Hub propio, no tocar `project.yaml`, respetar el aislamiento de estilos) y criterio de validación. Después de la ejecución, el Orchestrator verifica el resultado, lo mueve o integra si quedó fuera de lugar y registra procedencia. Si la skill choca con una regla (por ejemplo, genera su propio hub), se avisa y se adapta el resultado o se ofrece el fallback.

## 6. Guía de instalación de herramientas

Procedimiento incluido en el plugin como referencia (`references/tool-setup.md`), no como skill. Antes de usarlo, el Orchestrator busca si la persona tiene una skill de instalación compatible para esa herramienta y aplica la misma resolución de proveedor (incluida la pregunta si hay varias).

Para personas sin experiencia en consola: el Orchestrator ejecuta los comandos con autorización; la persona sólo hace pasos de interfaz (activar un plugin, autorizar una cuenta). Las instrucciones se adaptan al cliente detectado (Claude Desktop o terminal) y al sistema operativo.

Flujo: **detectar → explicar para qué sirve (2 líneas) → ofrecer guiar ahora / seguir con fallback / diferir → un paso por vez → verificar → persistir `tools.<id>.status`**.

| Herramienta | Detectar | Guiar | Verificar |
|---|---|---|---|
| Figma (MCP) | herramientas de Figma visibles en la sesión | Desktop: Plugins → Figma → activar y autorizar la cuenta (`/mcp` y Dev Mode no conectan Desktop). Terminal: `/mcp` → autenticar `figma`. | una llamada de identidad responde |
| OpenSpec | `openspec --version` | si hay skill de instalación visible, ofrecerla; si no: verificar Node ≥ 20.19, instalar `@fission-ai/openspec` con autorización, `openspec init` | versión y carpeta `openspec/` |
| Node.js / npm | `node --version` | indicar la descarga oficial e instalación por interfaz; la persona la ejecuta | versión ≥ requerida |
| Navegador para capturas | herramientas de navegador visibles | indicar cómo habilitar el navegador integrado | captura de prueba |

Reglas: no pedir ni escribir tokens o contraseñas; las autorizaciones OAuth las hace la persona; si la herramienta no queda operativa, usar el fallback sin presentarlo como equivalente; no reinstalar lo que ya funciona.

## 7. Cambios por archivo (plan)

| Archivo | Cambio |
|---|---|
| `plugin.json` | versión 0.4.0, descripción con el nuevo propósito |
| `skills/ux-orchestrate/SKILL.md` | objetivo, arranque N1, mapa de lectura, invariantes condicionados al Hub |
| `references/principles.md` | Hub como modalidad preferida, no contrato |
| `references/ux-scenarios.md` (nuevo) | catálogo, señales de clasificación, combinaciones |
| `scenarios/*.md` (nuevos, 9) | fichas por escenario |
| `references/delivery-strategy.md` (nuevo) | hub / direct, acceso del participante, estructura monorepo-ready |
| `references/question-hierarchy.md` (nuevo) | sección 3 |
| `references/capabilities.md` (nuevo) | firma de cada capacidad para buscar proveedores, sin nombres de skills |
| `references/tool-setup.md` (nuevo) | guía de instalación de herramientas |
| `references/external-policy.md` (nuevo) | políticas de repo/Vercel unificadas |
| `references/capability-resolution.md` | resolución por firma, pregunta ante duplicados, alcance de la elección, contrato al delegar |
| `references/prototype-extraction-contract.md` | propósito demo/testing/handoff; aislamiento siempre, extracción sólo en handoff |
| `references/artifact-model.md` | id, fuente, audiencia, motivo de stale; aprobación ≠ evidencia ≠ verificación |
| `references/workspace-architecture.md` | condicional a `delivery.mode: hub` |
| `fallbacks/presentation.md`, `prototype.md` | evidencia no sólo del prototipo; propósito del prototipo |
| `fallbacks/ux-audit.md`, `research.md`, `usability-test.md`, `design-system.md` (nuevos; `user-testing.md` se reemplaza) | procedimientos mínimos cuando no hay skill disponible |
| `templates/project.yaml` | schema 0.4.0: `ux`, `delivery.mode`, `prototype.purpose`, `tools` |
| `templates/CLAUDE.md` | secciones de Hub y extracción condicionales |

## 8. Validación

- Línea base 0.3.1 con los 14 casos de `evals/cases.json` (pendiente: login de la CLI).
- Misma corrida con 0.4.0; todos los criterios `debe`/`no_debe` y `v04` en cumple, sin regresión en 03, 06, 07 y 10.
- `claude plugin validate --strict` y prueba manual del ZIP en Desktop.
