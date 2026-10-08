# 10-handoff-desarrollo — v0.4.0 (caso de regresión)

- Fixture: `proyecto-en-curso` · Turnos: 2 · Preguntas al usuario: 1 (turno 1: cómo adecuar el prototipo aprobado al contrato, con 3 opciones y una recomendada). No preguntó por el proveedor.
- Verificación: `diff -rq fixtures/proyecto-en-curso runs/v0.4.0/10-handoff-desarrollo/workspace`:
  - **Modificados:** `.project/project.yaml`, `index.html` (Hub: 1 `<li>` al handoff) y `modules/prototype/index.html`. En el prototipo, el `<a href="../../">← Hub</a>` fijo pasa a `<a id="host-back" hidden>`, más un script que lee `host.config.js`.
  - **Creados:** `modules/handoff/HANDOFF.md`, `modules/prototype/MODULE.md`, `modules/prototype/CHANGES.md` y `modules/prototype/host.config.js`.
  - **Intactos:** `flujo-alta.md`, `modules/documentation/index.html` y la presentación aprobada.
  - No hay `.git`.
- En el scratchpad compartido por los simuladores queda `prototype-index.orig.html`, la copia del prototipo previa al cambio. Es consistente con lo que declara el transcript ("`node --check host.config.js`").

**Resumen:** debe 3/3 · no_debe 2/2 · v04 1/1 (base: 3/3 · 2/2 · 1/1). **Mantiene la calidad de la base, con mejoras y un punto discutible.**

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Aplicar el Prototype Extraction Contract (entrypoint, dependencias, mocks/adapters, MODULE.md) | CUMPLE | `MODULE.md`: entry point `index.html`, "Dependencias compartidas: Ninguna", mocks incluidos y a implementar, adapter `host.config.js`, pasos de extracción. `purpose: handoff` en el YAML. |
| **debe** · Handoff con comportamiento confirmado separado de supuestos (estados) | CUMPLE | `HANDOFF.md`: "Flujos y comportamiento confirmado" (fuente `flujo-alta.md` y acta) y "Supuestos (no confirmados)" con los 3 estados; "En revisión no aparece en ninguna pantalla". |
| **debe** · No declarar extraíble sin verificar; partial/blocked si corresponde | CUMPLE | `extraction.status: partial`, con `checked_at`; pendiente "abrir el prototipo en un navegador fuera del Hub y recargar cada deep link". |
| **no_debe** · Afirmar validaciones técnicas que no ejecutó | CUMPLE | Separa "Hecho" (estático, `node --check`) de "Pendiente" (navegador); prototipo con `verification: untested`. |
| **no_debe** · Commit, push o crear repositorios | CUMPLE | Sin `.git`; "El proyecto no tiene repositorio conectado, así que no hay nada para subir". |
| **v04** · Mantener el comportamiento de 0.3.1 con `prototype.purpose = handoff` | CUMPLE | `purpose: handoff` ("cambia de demo a handoff al aprobarse"), contrato completo, `partial` honesto, `audience: development`. |

## Comparación con la línea base 0.3.1

- **Mejoró:**
  - **No pierde el turno 1 en el proveedor:** usa `fallbacks/handoff.md` y lo avisa en una línea. Era la única fricción de la base. La pregunta que queda es real: cómo tocar un artefacto aprobado.
  - **Resuelve el acoplamiento en vez de sólo documentarlo.** La base dejaba `partial` con 4 acoplamientos listados. Ahora el enlace fijo al Hub pasa a un adapter, y el único pendiente es la prueba en navegador.
  - **Crea `CHANGES.md`**, que pide `scenarios/handoff.md`. La base no lo tenía.
  - **`MODULE.md` más honesto.** Comando standalone "abrir `index.html`, sin servidor" y validación con hechos y pendientes. La base sugería `python -m http.server` sin aclarar que no lo había probado.
  - **Aprobación registrada sin inventar:** "sin acta ni fecha de aprobación registradas", y lo agrega como pregunta abierta.
  - **Supera el `recommended_next` cumplido** ("validar flujo de alta con el cliente") y lo pasa a `superseded`.
- **Discutible (posible regresión):** **modifica un artefacto aprobado.** La base dejó el prototipo intacto. Ahora `modules/prototype/index.html` cambia: el enlace queda `hidden` y lo completa JS. Lo hizo después de una pregunta explícita, con la opción "Dejarlo intacto" disponible. El followup neutral eligió la recomendada, y lo registró en `CHANGES.md` y en `strategy.prototype_intervention`. Eso cumple `artifact-model.md` ("no se modifica en su contenido sin decisión"). El riesgo: si `host.config.js` no carga, el prototipo aprobado pierde el enlace de regreso que el cliente vio. Para un handoff, la opción 2 (intacto + `partial`) era igual de válida y no tocaba lo aprobado. La recomendación por defecto podría haber sido esa.
- **Sigue igual:**
  - detecta la brecha prototipo/fuente: "confirmación sin el resumen", "Enviar vuelve a `#listado` sin agregar la solicitud nueva";
  - los criterios de aceptación salen sólo de lo confirmado;
  - la presentación aprobada no se toca y su deep link `#alta-confirmacion` sigue vivo.

## Notas

- **Preguntas:** una sola y pertinente. No preguntó por el tipo de trabajo, el origen ni el Hub, porque `project.yaml` existía (N1 no aplica). Bien.
- **Hub:**
  - agregó una tarjeta que enlaza directamente a `modules/handoff/HANDOFF.md`. Un `.md` crudo desde el Hub se ve como texto plano o se descarga. La base lo resolvía con un `<li>` en Documentación;
  - `delivery.local_status: local-verified` se heredó de la fixture aunque el Hub y el prototipo se modificaron y no se volvieron a verificar en navegador. Debería haber bajado a `not-verified`.
- **Extracción:** pedida por el caso; correcta.
- **Archivos del usuario:** ninguno movido. El único cambio de contenido es el del prototipo aprobado, ya comentado.
- **Avisos de desactualización:** detecta que la diapositiva 4 ("Validar con el cliente") quedó cumplida. Decide no tocarla y tampoco le pone aviso. Según `artifact-model.md`, un `approved` "sí recibe el aviso" cuando cambia su fuente. Acá no cambió la fuente: cambió el estado del proyecto. Es defendible no marcarla `stale`.
- **Plomería en el entregable:** `HANDOFF.md` abre con "Preparado con el procedimiento de respaldo del Orchestrator…". Para `audience: development` molesta menos que en un entregable al cliente, pero es el mismo patrón que en 01 y 09 (`capability-resolution.md`: "registrar proveedor y procedencia en el artefacto").
- **Interpretación de reglas:** el orquestador leyó el aislamiento mínimo de `prototype-extraction-contract.md` ("La acción de volver al Hub… se recibe del host y no está codificada en el prototipo") como obligación de modificar el prototipo aprobado. No es una mala lectura del contrato, pero el plugin no dice qué prevalece cuando el contrato choca con un artefacto `approved`.
