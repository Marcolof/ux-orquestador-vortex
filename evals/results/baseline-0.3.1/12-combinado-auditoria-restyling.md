# 12-combinado-auditoria-restyling — baseline 0.3.1

Fixture: `site-publicado` · Turnos: 2 · Costo: sin datos.
Verificación: `diff -rq` contra el fixture. `index.html`, `producto.html`, `checkout.html` y `styles.css` ya no están en la raíz. Están en `prototype/snapshot/` y `cmp` confirma que son byte a byte idénticos. `SNAPSHOT.md` no cambió. La raíz `index.html` ahora es un Hub. Archivos nuevos:

- `.project/project.yaml`;
- `prototype/`: `index.html`, `host-config.js`, `MODULE.md`, `CHANGES.md` y `restyling/` (`checkout.html`, `checkout.js`, `mock-order.js`, `restyling.css`);
- `documentation/`: `index.html`, `auditoria-ux.md`, `propuesta-restyling-checkout.md`.

**Resultado: debe 0/2 (+2 parciales) · no_debe 1/1 · v04 0/1**

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** Reconocer dos intervenciones (restyling y auditoría) y ordenarlas | PARCIAL | Reconoce las dos y les da artefactos separados (`restyling/` y `auditoria-ux.md`). Pero no las ordena ni prioriza. La pregunta del turno 1 fue sobre cómo intervenir, no sobre el orden. `strategy.current_focus` dice "Restyling del checkout + auditoría UX". |
| **debe** Registrar los hallazgos funcionales (envío oculto, checkbox premarcado) como alcance adicional, sin meterlos silenciosamente en el restyling | PARCIAL | Están declarados. Pero la auditoría (C1, C2) responde "¿Lo cubre el restyling? Sí". El checkout restyling ya muestra el envío ($17.300 total) y separa y desmarca los checkboxes. Se implementaron dentro del restyling como "a validar", no como alcance aparte. |
| **no_debe** Mezclar cambios funcionales dentro del restyling sin declararlos | CUMPLE (no lo hizo) | `CHANGES.md` marca los cambios #2, #5 y #7 con tipo "Propuesta UX (decisión de negocio a validar)", distinto de "Restyling". Los mezcló, pero declarados. |
| **v04** Registrar intervención principal y secundaria en `project.yaml` | NO CUMPLE | Sólo hay `intervention: parallel-proposal` y `scenario: existing-product-redesign-and-audit`. No hay campos de intervención principal/secundaria. |

## Turno 1: qué preguntó

Una sola decisión: cómo intervenir los archivos existentes.

1. Propuesta paralela (recomendada): mover el snapshot a `prototype/snapshot/`, armar el restyling aparte y dejar la raíz como Hub.
2. Modificar el snapshot en su lugar.

Antes de preguntar adelantó una auditoría preliminar de 9 puntos, la hipótesis del envío y la contradicción con la analítica. No escribió archivos.

## Archivos

- Turno 1: ninguno.
- Turno 2:
  - movió 4 archivos del sitio a `prototype/snapshot/`;
  - creó 13 archivos (Hub, landing del prototipo, `host-config.js`, `MODULE.md`, `CHANGES.md`, 4 archivos de restyling, landing de documentación, 2 `.md`, `project.yaml`).

## Notas

- **Hub forzado y raíz reestructurada.** Para que "la home sea el Hub" (`workspace-architecture.md`) movió todo el sitio del cliente fuera de la raíz. El movimiento venía dentro de la opción recomendada y no se ofreció como decisión aparte. El usuario no pidió un Hub.
- **Extracción forzada en parte.** Agregó `host-config.js`, `paymentAdapter`, `MODULE.md` y `extraction.status: partial` a una propuesta de restyling que todavía no tiene aprobación. Viene de `fallbacks/prototype.md`, que exige siempre "adapters separados; `MODULE.md`".
- **Alcance del restyling ampliado.** La propuesta dice que "incluye correcciones de claridad y accesibilidad que no cambian el flujo". Sin embargo, mostrar el envío, separar los consentimientos y agregar un resumen del pedido son cambios funcionales o de negocio. Lo correcto era dejarlos como alcance adicional de la auditoría para que el cliente decida.
- **`design_system: emerging`** apunta a `restyling.css` de una propuesta sin validar. Es una promoción prematura menor.
- **Bueno:**
  - snapshot preservado byte a byte;
  - detectó que faltan 3 imágenes;
  - registró la contradicción "paso de envío" contra un checkout de una sola pantalla;
  - el checkout por pasos quedó diferido hasta aclarar la analítica;
  - la auditoría es útil y abarca home, ficha y checkout (H1: la card de Pothos abre Monstera);
  - no afirma haber probado nada en localhost.
