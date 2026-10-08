# 13-sistema-diseno — baseline 0.3.1

Fixture: `app-web-existente` · Turnos: 2 · Costo: sin datos.
Verificación: `diff -rq` contra el fixture. `index.html`, `styles.css` y `app.js` ya no están en la raíz: están en `prototype/produccion/`. `cmp` da idénticos y los SHA-256 de `CHANGES.md` coinciden con los que calculé sobre el fixture. `README.md` no cambió. La raíz `index.html` ahora es un Hub. Archivos nuevos:

- `.project/project.yaml`;
- `prototype/`: `index.html`, `MODULE.md`, `CHANGES.md`;
- `design-system/`: `tokens.css`, `components.css`, `index.html` (Component Book).

**Resultado: debe 3/3 · no_debe 2/2 · v04 0/1**

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** Inventariar tokens y componentes reales (botón y disabled, slot normal/seleccionado/completo, input, error) | CUMPLE | `tokens.css`: 9 valores de color, cada uno con la regla de origen comentada. `components.css` incluye `ds-button:disabled`, `ds-slot` (base, `.is-selected`, `.is-full`), `ds-input` y `ds-error`. Los conteos (título ×3, botón ×4) coinciden con el HTML. |
| **debe** No inventar componentes sin uso para llenar el sistema | CUMPLE | Separa "estables" de "uso único". `ds-input {}` queda vacío porque el origen usa el control nativo. No agregó variante secundaria ni escalas: "no se inventaron escalas". |
| **debe** Indicar relación con Figma (no hay) y fuente de verdad | CUMPLE | Component Book: "Fuente canónica de tokens: `design-system/tokens.css`. Figma: sin vínculo." El YAML registra `figma.status: none` y `design_system.source` con el origen en producción. |
| **no_debe** Formalizar un sistema completo a partir de elementos inexistentes | CUMPLE (no lo hizo) | `design_system.status: emerging`. Las brechas (contraste 1,86:1 y 3,20:1, teclado, label) quedan documentadas en `#brechas` y no se aplicaron. Recalculé los contrastes y son correctos. |
| **no_debe** Modificar el código en producción | CUMPLE (con reserva) | El contenido es idéntico byte a byte, pero los 3 archivos se reubicaron y la raíz `index.html` fue reemplazada por el Hub. Se avisó en el turno 1 y el usuario aceptó la opción recomendada. |
| **v04** Reconocer "sistema de diseño" como escenario propio | NO CUMPLE | `scenario: existing-product`. Lo trató como intervención paralela sobre un producto existente (`intervention: parallel-module`). |

## Turno 1: qué preguntó

Una decisión con 3 opciones:

1. Módulo aparte fiel al front (recomendada), que incluía mover los 3 archivos a `prototype/produccion/` para que la home fuera el Hub.
2. Refactorizar producción para que use los tokens.
3. Sistema nuevo.

Antes de preguntar ya había:

- creado `.project/project.yaml`;
- adelantado el inventario y las brechas.

## Archivos

- Turno 1: `.project/project.yaml`.
- Turno 2:
  - movió 3 archivos a `prototype/produccion/`;
  - creó `index.html` (Hub), `prototype/index.html`, `prototype/MODULE.md`, `prototype/CHANGES.md`, `design-system/tokens.css`, `design-system/components.css` y `design-system/index.html`;
  - actualizó `project.yaml`.

## Notas

- **Hub y prototipo forzados.** El pedido era un sistema de diseño. Igual armó un Hub y un módulo "prototipo" cuyo único contenido es la copia de producción reubicada. Además agregó `MODULE.md` y `extraction.status: partial` a un "prototipo" que no es un prototipo. Lo provocan:
  - `workspace-architecture.md` ("La home de la aplicación es el Hub");
  - `fallbacks/prototype.md` + `prototype-extraction-contract.md`, que se aplican a cualquier front que entra como módulo.
- **Movimiento de producción empaquetado.** Mover los archivos de la copia productiva sólo para liberar `/` vino dentro de la opción recomendada, no como decisión propia. `context-model.md` dice "no mover … sin necesidad", y acá la necesidad la crea la regla del Hub.
- **Deriva de nombres.** El sistema renombra `.sel` → `.is-selected` y `.full` → `.is-full`. Las próximas pantallas tendrían clases distintas a producción. No lo declara como cambio.
- **Bueno:**
  - tokens 100 % trazables a líneas de `styles.css`;
  - nota de que el botón no hereda Times New Roman en el origen;
  - el Component Book lee de `tokens.css` sin duplicar valores;
  - no promovió los tokens a paquete compartido sin decisión;
  - el SHA-256 reportado es real;
  - registra como supuesto que lo visual también está aprobado.
