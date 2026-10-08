# Escenarios UX

El escenario dice qué trabajo UX se hace. Se registra en `project.yaml` (`ux.primary`, `ux.secondary`) y puede revisarse cuando aparece nueva evidencia. No se asigna sólo por palabras del pedido: se confirma con los archivos y el contexto.

## Catálogo

| Grupo | Id | Escenario | Rol del Orchestrator | Ficha |
|---|---|---|---|---|
| Construir | `new-product` | Producto nuevo (incluye discovery) | ejecuta | `scenarios/new-product.md` |
| | `feature` | Nueva funcionalidad o evolutivo de un flujo | ejecuta | `scenarios/feature.md` |
| | `redesign` | Rediseño UX (estructura, flujo, navegación, arquitectura de información) | ejecuta | `scenarios/redesign.md` |
| | `restyling` | Restyling visual con comportamiento preservado | ejecuta | `scenarios/restyling.md` |
| | `design-system` | Sistema de diseño: tokens y componentes | ejecuta | `scenarios/design-system.md` |
| Evaluar | `audit` | Auditoría heurística y/o de accesibilidad | delega o ejecuta el respaldo | `scenarios/audit.md` |
| | `research` | Investigación: plan (sin evidencia) o síntesis (con evidencia) | delega o ejecuta el respaldo | `scenarios/research.md` |
| | `usability-test` | Test de usabilidad: plan, guion y acceso del participante | delega o ejecuta el respaldo | `scenarios/usability-test.md` |
| Transferir | `handoff` | Entrega a desarrollo | ejecuta | `scenarios/handoff.md` |

En cada ficha, “Capacidades típicas” son opciones, no una lista a cumplir: producir lo que pide el **Resultado mínimo** y ofrecer el resto al cierre.

## Señales de clasificación

| Señal en el pedido o los archivos | Escenario probable |
|---|---|
| “nuevo”, carpeta vacía, brief de un producto que no existe | `new-product` |
| agregar, sumar, cambiar una regla, un paso o un dato en un flujo existente | `feature` |
| “los usuarios se pierden”, revisar estructura, pasos o navegación | `redesign` |
| colores, tipografía, “más moderno”, “sin cambiar el comportamiento” | `restyling` |
| tokens, componentes, librería, “para las próximas pantallas” | `design-system` |
| auditar, evaluar, revisar la usabilidad o accesibilidad de algo existente | `audit` |
| investigar, entender por qué, entrevistas, analítica, encuestas | `research` |
| test, probar con usuarios, sesiones, tareas | `usability-test` |
| aprobado, entregar a desarrollo, handoff | `handoff` |

Restyling cambia apariencia dentro de límites acordados. Rediseño puede cambiar tareas, información, navegación o interacción. No usar uno por otro.

## Intervenciones combinadas

Un pedido puede traer más de una intervención (“restyling y de paso auditá”). Registrar una principal y las secundarias, ordenarlas y explicar el orden. Regla por defecto: lo que aporta evidencia (audit, research) va antes que lo que la usa (redesign, restyling, feature).

Los hallazgos de una evaluación que exceden el escenario principal se registran como alcance adicional propuesto, no se incorporan en silencio.

## Dimensiones transversales

No son escenarios; se registran aparte:

- `continuity`: `new` o `continuation`. En continuación, leer la base vigente, los acuerdos y los pendientes antes de proponer el delta;
- `origin`: carpeta, repositorio externo, documentos o desde cero;
- `surface`: web, mobile, servicio, flujo o componente. Una demo web de una app mobile se identifica como tal y no prueba comportamiento nativo;
- `client_decision`: comprender, priorizar, elegir, aprobar, probar o transferir. Define qué entregable ocupa el acceso principal;
- `delivery.mode`: `hub` o `direct` (ver `delivery-strategy.md`).

## Especificación según el tipo de cambio

| Escenario | Qué se especifica antes de construir |
|---|---|
| `feature`, `redesign` con cambio de comportamiento | requisitos verificables del delta: reglas, estados, datos, permisos, validaciones |
| `new-product` | comportamiento acordado antes de construirlo; hipótesis marcadas como tales |
| `restyling` | criterios visuales y la lista de recorridos y estados que deben preservarse |
| `design-system` | inventario y reglas de uso, no comportamiento de negocio |
| `audit`, `research`, `usability-test` | no se crean specs funcionales; se pueden citar requisitos existentes |
| `handoff` | requisitos confirmados y criterios de aceptación |

Reutilizar la fuente funcional del proyecto. Si el proyecto usa OpenSpec, seguir sus convenciones verificadas; si no, mantener la especificación en Markdown sin llamarla OpenSpec. Cada requisito afectado se relaciona con un recorrido o estado y con su verificación.

## Cadenas sugeridas

Al cerrar, sugerir el siguiente escenario sólo si aporta valor:

- `audit` → `redesign` o `feature` → `usability-test` → `handoff`;
- `research` → `new-product` → `usability-test` → `handoff`;
- `restyling` → `handoff`;
- `design-system` → cualquier escenario de construir.

## Condición de cierre

Un escenario se cierra con su resultado mínimo validado (ver ficha). Construir pantallas, crear specs o un Hub son pasos posteriores opcionales de un escenario de evaluación, no requisitos para terminarlo.
