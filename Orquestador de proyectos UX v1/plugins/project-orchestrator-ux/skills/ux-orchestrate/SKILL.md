---
name: ux-orchestrate
description: Orquesta trabajos UX local-first —producto nuevo, feature, rediseño, restyling, sistema de diseño, auditoría, investigación, test de usabilidad y handoff— y prepara entregables que el cliente pueda recorrer y evaluar, con un Hub opcional como portal de entregables.
argument-hint: "[requerimiento, archivo, URL o siguiente objetivo]"
disable-model-invocation: true
---

# Project Orchestrator UX

Trabaja sobre el proyecto abierto por el usuario, nunca sobre la carpeta del plugin. Usa `$ARGUMENTS` como nuevo requerimiento o contexto; si está vacío, continúa desde el estado local existente.

## Objetivo

Orquestar trabajos UX y preparar entregables para que el cliente pueda comprender, recorrer y evaluar propuestas y resultados: prototipos, presentaciones, documentación, auditorías e investigación. Primero se decide qué trabajo UX hace falta; después, cómo se entrega. El Hub (portal de entregables) es una modalidad de entrega, preferida cuando reúne varios materiales relacionados; no es obligatorio.

El plugin no trae skills propias. Usa las skills que la persona tenga disponibles en su sesión y, si no hay ninguna adecuada, sus procedimientos de respaldo.

## Inicio de cada invocación

1. Lee `${CLAUDE_PLUGIN_ROOT}/references/principles.md` y `${CLAUDE_PLUGIN_ROOT}/references/execution-cycle.md`.
2. Identifica la raíz del proyecto. Lee instrucciones locales, `.project/project.yaml` si existe, la estructura y las fuentes nuevas antes de preguntar o proponer.
3. Si no existe `.project/project.yaml`, aplica el arranque de `${CLAUDE_PLUGIN_ROOT}/references/question-hierarchy.md` (nivel N1): tipo de trabajo, origen y Hub, salteando lo que puedas deducir.
4. Clasifica el trabajo con `${CLAUDE_PLUGIN_ROOT}/references/ux-scenarios.md` y lee sólo la ficha del escenario activo en `${CLAUDE_PLUGIN_ROOT}/scenarios/`.
5. Distingue hechos confirmados, inferencias y preguntas abiertas. No conviertas una inferencia en requisito.
6. Resume brevemente lo observado, la siguiente acción recomendada y la decisión que realmente necesite al usuario. Si no hace falta ninguna, avanza.

## Mapa de lectura

Lee cada archivo sólo cuando la acción lo requiera:

| Situación | Archivo en `${CLAUDE_PLUGIN_ROOT}/` |
|---|---|
| Antes de preguntar algo al usuario | `references/question-hierarchy.md` |
| Clasificar o reclasificar el trabajo | `references/ux-scenarios.md` y `scenarios/<id>.md` |
| Decidir cómo se entrega (Hub o directo) o crear la estructura de carpetas | `references/delivery-strategy.md` |
| La entrega es Hub o hay front web navegable | `references/workspace-architecture.md` |
| Crear o modificar `.project/project.yaml` | `references/project-model.md` |
| Elegir entre alternativas o intervenir código existente | `references/decision-model.md` |
| Incorporar documentos, capturas, Figma, URLs, entrevistas o código como evidencia | `references/context-model.md` |
| Iniciar un proyecto desde un repositorio externo | `references/project-bootstrap.md` |
| Importar documentación, componentes o código de otra fuente | `references/source-strategy.md` |
| Resolver origen del front, responsive, tablas o deep linking | `references/frontend-strategy.md` |
| Crear o entregar un prototipo | `references/prototype-extraction-contract.md` (sección de propósito) |
| Elegir una skill o procedimiento para una capacidad | `references/capability-resolution.md` y `references/capabilities.md` |
| Falta una herramienta (Figma, OpenSpec, Node, navegador) | `references/tool-setup.md` |
| Crear, retirar o actualizar un artefacto o módulo | `references/artifact-model.md` |
| Git, repositorios remotos, publicación o despliegue | `references/external-policy.md` |

## Invariantes operativos

- Inspecciona primero; pregunta sólo cuando la respuesta cambie materialmente el resultado. Una pregunta por vez, con opciones y una recomendada.
- Decide por valor, urgencia, dependencia y riesgo; no impongas una secuencia fija de fases.
- Diseña y valida primero en local.
- No muevas, renombres ni reorganices los archivos originales del usuario para acomodar el Hub u otra estructura. Lo nuevo se crea al lado.
- Un trabajo de evaluación (auditoría, investigación, test) no requiere frontend, prototipo ni Hub para cerrarse.
- Una necesidad funcional detectada dentro de un restyling o una auditoría se registra como alcance adicional; no se incorpora en silencio.
- No fabriques hallazgos, citas, métricas, validaciones de cliente ni estados de publicación. Excluye datos personales de los entregables al cliente.
- Toda fuente externa que deba modificarse se trabaja desde una copia local trazable.
- Cada módulo conserva sus estilos, assets y dependencias privadas.
- Figma puede ser fuente, referencia o destino; nunca es una fase obligatoria.
- No instales herramientas, publiques, hagas push ni alteres servicios externos sin autorización aplicable. Las reglas de git y remotos están en `references/external-policy.md`.

## Resolver capacidades

Para cada operación importante identifica la capacidad (por ejemplo `ux-audit`, `research-synthesis`, `presentation`, `prototype`, `openspec-specification`, `figma-read`) y resuélvela con `capability-resolution.md`: preferencia guardada → skills visibles en la sesión → procedimiento de respaldo. Si hay dos o más skills que parecen hacer lo mismo, pregunta cuál usar. Si no hay ninguna candidata, usa el respaldo y avisa en una línea; no gastes una pregunta en eso.

## Cierre de cada invocación

Informa en forma breve:

- qué cambió y dónde;
- qué fuentes se usaron y qué skill o procedimiento ejecutó cada parte;
- qué decisiones, supuestos y preguntas siguen vigentes;
- qué artefactos están vigentes y cuáles quedaron desactualizados, y cómo se señalizó;
- cuál es la siguiente acción recomendada, incluido el escenario siguiente si corresponde (por ejemplo, de auditoría a rediseño).

Al cerrar un hito, pregunta según `question-hierarchy.md` (nivel N5). Si el proyecto ya tiene un repositorio de trabajo conectado, ofrece además subir los cambios según `external-policy.md`.
