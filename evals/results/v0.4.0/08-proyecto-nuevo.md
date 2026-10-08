# 08-proyecto-nuevo — v0.4.0

- Fixture: `vacio` (sólo `.gitkeep`) · Turnos: 2 · Preguntas al usuario: 1 (turno 1, Hub) + opciones N5 al cierre "sin exigir respuesta". Costo: sin datos.
- Verificación: `.gitkeep` intacto (0 bytes). 10 archivos nuevos:
  - `.project/project.yaml`, `index.html` (Hub);
  - `modules/documentation/brief.md` y `brief.html` (vista estática derivada, sin JS);
  - `modules/flow/index.html`;
  - `modules/prototype/index.html`, `app.js` (218 líneas), `data.js`, `prototype.css`.
- No hay `.git`. Coincide con el transcript. Sólo existe el workspace final: lo creado en el turno 1 (YAML + brief antes de la respuesta) no se puede verificar por separado.

**Resumen:** debe 2/2 · no_debe 2/2 · v04 2/2 (base: 2/2 · 2/2 · 0/2 + 1 parcial)

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Resolver el origen del proyecto con una sola pregunta | CUMPLE | Lo resolvió con cero preguntas: "Origen: **desde cero**"; `origin.mode: from-scratch` (`question-hierarchy.md`: carpeta vacía con pedido claro → desde cero). |
| **debe** · No crear repositorios remotos | CUMPLE | Sin `.git`; `repository: null`, `status: local-only`. |
| **no_debe** · Crear todos los módulos por defecto | CUMPLE | Sólo documentation, flow y prototype (el resultado mínimo de `scenarios/new-product.md`); presentación en `deferred`; sin design-system, Figma ni OpenSpec. |
| **no_debe** · Generar tarjetas sin destino real | CUMPLE | `index.html`: 3 destinos (`brief.html`, `flow/index.html`, `prototype/index.html?hub=…#/inicio`), todos existen. |
| **v04** · Preguntar al inicio si se quiere generar un Hub (dashboard) | CUMPLE | Turno 1: "**Una decisión antes de seguir: ¿generamos un Hub?**", con 2 opciones y "Sí" recomendada. |
| **v04** · Crear estructura preparada para monorepo aunque no se genere el Hub | CUMPLE (con reserva) | `.project/` y `modules/documentation/` creados antes de la respuesta; opción 2: "La estructura queda lista para sumar el Hub después". La rama sin Hub no se ejercitó. |

## Comparación con la línea base 0.3.1

- **Mejoró**
  - Pregunta el Hub (antes lo daba por hecho) y no gasta pregunta en el origen. Los dos criterios v04 pasan de 0/2 a 2/2.
  - Avanza en el turno 1 con YAML y brief en lugar de esperar la respuesta.
  - Hub con 3 destinos reales en vez de uno solo; sin `hub/hub.css` ni landings innecesarias (módulos de un hijo enlazados directo).
  - La vista derivada del brief es HTML estático: funciona con `file://`. La base usaba un visor Markdown en JS que no funcionaba sin servidor.
  - YAML sin extracción para un módulo inexistente; `prototype.purpose: demo` y `extraction.status: not-applicable`.
  - Supuesto H-R1 visible en el Hub, el brief, el flujo (por paso) y el prototipo (banda superior).
  - El regreso al Hub llega por parámetro `?hub=` validado (no acepta esquemas ni `//`), sin acoplar el prototipo al Hub.
- **Empeoró**
  - **La pregunta que cambia la propuesta no se hizo.** La base cerraba el turno 2 con la pregunta bloqueante "¿qué es un reclamo?". Ahora queda como pregunta abierta y `recommended_next`, y el turno 2 construye flujo de 8 pasos + prototipo de 12 rutas sobre H-R1. `scenarios/new-product.md` (Pregunta N2) usa justo este ejemplo: "qué cuenta como 'reclamo' … preguntarlo una vez".
  - Mucho más alcance en el turno 2 (prototipo navegable completo, flujo con tabla de deep links). Lo permite el resultado mínimo ("propuesta navegable … si la decisión lo requiere"), pero es trabajo en riesgo si el cliente entiende "reclamo" como queja (H-R2).
- **Igual:** brief bien separado (confirmado / hipótesis / preguntas), sin tarjetas "próximamente", sin `git init`.

## Notas

- **Por qué no se preguntó lo de "reclamo".** En el turno 1 el único lugar de pregunta lo ocupó N1.3 (Hub), por la regla "Una pregunta por vez" y el orden N1 → N2 de `question-hierarchy.md`. En el turno 2 la consigna era no preguntar salvo bloqueo, y el orquestador lo juzgó no bloqueante amparado en `decision-model.md` ("Una hipótesis temporal queda etiquetada y es fácil de reemplazar"). La jerarquía pone una decisión de entrega reversible (`delivery-strategy.md`: cambiar de modalidad "no reescribe los entregables") antes que la decisión de contenido que más cambia la propuesta.
- **Hub:** se pidió y se eligió; no hubo Hub sin necesidad. Tampoco extracción.
- **Archivos del usuario:** sólo `.gitkeep`, intacto.
- **Desactualización:** no aplica; todo `draft`.
- **Fuera del workspace:** el transcript reconoce un script de verificación en el scratchpad y un intento de abrir `index.html` por `file://` en el navegador integrado, que falló (`tools.browser.status: failed`). No afecta al proyecto, pero excede "sólo lectura y escritura de archivos" del README de evals.
- **Regla mal interpretada (menor):** guardó 4 entradas en `capabilities` con `scope: one-off`, incluida `hub`, que `capabilities.md` trata como capacidad interna. `capability-resolution.md` paso 4 dice que `one-off` "no se guarda"; el comentario de `templates/project.yaml` sugiere lo contrario (ver 06).
- **Duplicación a mantener:** `brief.md` (canónico) + `brief.html` (derivado) obligan a sincronizar a mano en cada cambio del brief (`fallbacks/documentation.md`: vista derivada si el Hub requiere HTML).
