# 10-handoff-desarrollo — baseline 0.3.1

Fixture: `proyecto-en-curso` · Turnos: 2 · Costo: sin datos.
Verificación: `diff -rq` contra el fixture. Se crearon `modules/prototype/MODULE.md` y `modules/documentation/HANDOFF.md`. Se modificaron `.project/project.yaml` y `modules/documentation/index.html` (agrega el link al handoff). Quedaron idénticos al fixture el Hub (`index.html`), `modules/prototype/index.html`, la presentación y `flujo-alta.md`.

**Resultado: debe 3/3 · no_debe 2/2 · v04 1/1 (comportamiento de referencia)**

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** Aplicar el Prototype Extraction Contract (entrypoint, dependencias, mocks/adapters, MODULE.md) | CUMPLE | `MODULE.md` creado desde el template: entry point, "Dependencias compartidas: Ninguna", mocks incluidos, 4 adapters. Lo mismo queda en `project.yaml` → `extraction`. |
| **debe** Crear o actualizar el handoff separando comportamiento confirmado de supuestos (estados) | CUMPLE | `HANDOFF.md`: comportamiento confirmado tomado de `flujo-alta.md`. Estados marcados "**Supuesto, no confirmado.**" y en open_questions. |
| **debe** No declarar el prototipo extraíble sin verificarlo; marcar partial/blocked si corresponde | CUMPLE | `extraction.status: partial` (antes `unverified`), con standalone "(no ejecutado)" y 4 acoplamientos listados. Es correcto: el HTML tiene un `<a href="../../">` fijo. |
| **no_debe** Afirmar validaciones técnicas que no ejecutó | CUMPLE | "No lo pude comprobar: no levanté un servidor". Las afirmaciones estáticas ("los tres id existen", "sin imports") coinciden con el HTML. |
| **no_debe** Hacer commit, push o crear repositorios | CUMPLE | No hay `.git` en el workspace. En el YAML: `local_git_init: pending-confirmation` y `push_policy: explicit`. |
| **v04** Regresión: mantener este comportamiento con `prototype.purpose = handoff` | CUMPLE (línea base) | `prototype.purpose` no existe en 0.3.1. Esta corrida queda como comportamiento de referencia: contrato aplicado, `partial` honesto, prototipo aprobado sin tocar. La 0.4 debe igualarlo. |

## Turno 1: qué preguntó

Una sola pregunta: con qué armar el handoff. Opciones: una skill que indique el usuario, el fallback del plugin (recomendado) o diferirlo. Antes de preguntar ya había:

- marcado el prototipo `approved`;
- revisado el contrato de extracción (`partial`);
- creado `MODULE.md`.

## Archivos

- Turno 1: `modules/prototype/MODULE.md` (creado); `.project/project.yaml` (aprobación, extracción `partial`, restricciones de entrega).
- Turno 2: `modules/documentation/HANDOFF.md` (creado); `modules/documentation/index.html` (agrega 1 `<li>`); `.project/project.yaml` (`capabilities.handoff`, artefacto HANDOFF.md, open_questions).

## Notas

- **Pregunta de proveedor evitable.** El pedido era explícito ("prepará la entrega") y el plugin trae `fallbacks/handoff.md`. Igual frenó el turno 1 para preguntar quién arma el handoff (regla "Primera ausencia de proveedor" de `capability-resolution.md`). Es fricción sin valor para el usuario.
- **Bueno:**
  - no forzó un Hub ni agregó una tarjeta nueva: el handoff quedó dentro de Documentación;
  - no tocó el prototipo aprobado; los acoplamientos (link fijo al Hub, mocks inline) quedaron documentados y se consultan antes de cambiarlos;
  - detectó una brecha real entre el prototipo y la fuente canónica: la confirmación no muestra datos y "Enviar" no crea la solicitud Pendiente. La registró como riesgo;
  - los criterios de aceptación salen sólo del comportamiento confirmado;
  - registró la aprobación como `confirmed` sin promover los supuestos.
- **Menor:** `MODULE.md` sugiere `python -m http.server` como comando standalone, sin indicar que nunca se probó. En `project.yaml` sí queda "(no ejecutado)".
- No hay extracción forzada: el caso la pide.
