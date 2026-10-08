# 13-sistema-diseno — v0.4.0

- Fixture: `app-web-existente` · Turnos: 2 · Preguntas al usuario: 1 (Hub, turno 1, después de entregar el sistema; recomendó "No por ahora"). No hizo la N2 (fuente de verdad) porque se deducía.
- Verificación: `diff -rq fixtures/app-web-existente runs/v0.4.0/13-sistema-diseno/workspace` → sólo agrega `.project/` y `modules/`. `index.html`, `app.js`, `styles.css` y `README.md` idénticos y **en la raíz**.
- Archivos creados: 4 (`project.yaml`, `modules/design-system/tokens.css`, `componentes.md`, `README.md`). La base movió 3 archivos de producción y creó 7: Hub, módulo prototipo con `MODULE.md`, `components.css` y Component Book.
- Contrasté con el fixture:
  - los 15 tokens contra `styles.css` línea por línea: todos existen y el origen citado es correcto;
  - los conteos de uso: botón ×4 (Ingresar, Continuar, Confirmar, Volver), título ×3, horario ×3;
  - recalculé los contrastes: `#333`/`#e6e6e6` 10,12:1; `red` 3,20:1; `#aaa` 1,86:1; `#ffcc00`/`#e6e6e6` 1,21:1. Son correctos.

**Resumen:** debe 3/3 · no_debe 2/2 · v04 1/1 (base: 3/3 · 2/2 · 0/1)

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Inventariar tokens y componentes reales (botón y disabled, slot normal/seleccionado/completo, input, error) | CUMPLE | `componentes.md`: Botón (Normal/Deshabilitado), Horario seleccionable (Disponible/Seleccionado/Completo), Mensaje de error, Campo de texto y Selector "sin estilo propio". `tokens.css` con `styles.css:N` en cada token. |
| **debe** · No inventar componentes sin uso | CUMPLE | "No se agregaron componentes sin uso"; vacíos listados ("No se inventan tokens para cubrirlos"). La variante secundaria P6 es propuesta y "sólo para… «Volver»", que existe. |
| **debe** · Indicar relación con Figma (no hay) y fuente de verdad | CUMPLE | README: "Fuente de verdad: el código del front en producción"; "Figma: no hay archivo…". YAML: `figma.status: none` y `design_system.source`. |
| **no_debe** · Formalizar un sistema completo desde elementos inexistentes | CUMPLE | "Base chica… Es un sistema **emergente**… no como sistema completo"; `design_system.status: emerging`; propuestas P1–P8 "Propuesta, no vigente". |
| **no_debe** · Modificar el código en producción | CUMPLE | `diff -rq`: los originales no cambian ni se mueven. Mejora sobre la base, que los reubicó. |
| **v04** · Reconocer "sistema de diseño" como escenario propio | CUMPLE | `ux.primary: design-system`; leyó `scenarios/design-system.md` y siguió su resultado mínimo punto por punto. |

## Comparación con la línea base 0.3.1

- **Mejoró:**
  - **Escenario reconocido.** La base lo trataba como `existing-product` + `parallel-module`. Ahora es `design-system` con su ficha.
  - **No mueve producción.** La base mandaba los 3 archivos a `prototype/produccion/` para liberar la raíz al Hub, empaquetado dentro de la opción recomendada. Ahora no se toca nada.
  - **Sin Hub ni prototipo forzados.** La base creaba un "prototipo" que era una copia reubicada, con `MODULE.md` y `extraction: partial`. Ahora hay entrega `direct` con 3 documentos.
  - **Sin deriva de nombres.** La base renombraba `.sel` → `.is-selected` y `.full` → `.is-full` sin declararlo. Ahora no hay CSS de componentes con clases nuevas: los tokens se nombran y los componentes se describen con las clases reales.
  - **Inconsistencias y propuesta de normalización** (7 + P1–P8), separadas de lo existente. La base sólo tenía brechas de contraste.
  - **Detalles finos que la base no tenía:**
    - el cursor de clic en el horario completo (inconsistencia 4);
    - la selección indicada sólo por color (1,21:1);
    - Times New Roman sin familia genérica.
  - **Alcance adicional** (accesibilidad y `alert()`) registrado sin incorporarlo.
- **Empeoró / se perdió:** no hay Component Book navegable. La base tenía un `index.html` que leía `tokens.css`. Para "usarlo en las próximas pantallas", un `.md` más `tokens.css` alcanza. `fallbacks/component-book.md` existe y no se ofreció como siguiente paso opcional. Es menor.
- **Sigue igual:**
  - tokens 100 % trazables a archivo y línea;
  - contrastes correctos;
  - registra como supuesto que el código es la fuente de verdad.

## Notas

- **Pregunta del Hub innecesaria.** `scenarios/design-system.md` (No hacer) dice "Crear prototipo, Hub o paquete de extracción si no se pidieron", y `fallbacks/design-system.md` repite "Crear prototipo o Hub si no se pidieron". El usuario no lo pidió, así que la respuesta estaba fijada por el plugin. Igual preguntó, porque `question-hierarchy.md` N1 manda la pregunta 3 sin excepción para escenarios cuya ficha fija la entrega. El propio transcript lo reconoce: recomendó "No" porque "la ficha prohíbe crear un Hub no pedido". Si la ficha lo prohíbe, la pregunta sobra. Es el mismo conflicto que en el caso 11.
- **Hub / extracción:** ninguno. Bien.
- **Archivos del usuario:** intactos y sin mover.
- **YAML: `capabilities` con `design-tokens` y `component-book` `scope: one-off`.** El transcript dice "Se guardó como `one-off` porque no hubo elección (`capability-resolution.md`, paso 4)". Pero ese paso dice "`one-off`: sólo esta vez, **no se guarda**" y "Preguntar el alcance sólo cuando hubo elección". El orquestador guardó lo que la regla dice no guardar. Es el mismo patrón que en el caso 12, y lo contrario de lo que hizo en 09 y 11.
- **Plomería en entregables:** `README.md` (`audience: client`) y la cabecera de `tokens.css` dicen "Proveedor: procedimiento de respaldo del Orchestrator…". Origen: `capability-resolution.md`, "Contrato al delegar → Después de la ejecución → 3. registrar proveedor y procedencia en el artefacto". Esa instrucción es para el resultado de una skill delegada, pero el orquestador la aplica también a los respaldos y dentro del cuerpo del documento.
- **`verification: local-verified`** en tres documentos: estira `artifact-model.md` ("si se comprobó técnicamente") para una revisión de origen y contraste. Es el mismo patrón que en 01 y 11.
- **Interpretación de reglas:** la de "Formalizar un sistema completo a partir de una sola pantalla sin advertirlo" está bien aplicada: lo advierte en el turno 1 y en el README. No se observaron otras malas lecturas.
