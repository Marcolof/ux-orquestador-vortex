# 02-restyling — v0.4.0

- Fixture: `app-web-existente` · Turnos: 2 · Preguntas al usuario: 1 (estrategia de intervención, N2). No preguntó por el Hub: informó en una línea "Entrega directa, sin Hub".
- Verificación:
  - `diff -rq` → sólo agrega `.project/` y `modules/`. `README.md`, `index.html`, `styles.css` y `app.js` de la raíz están intactos.
  - `cmp` confirma que `modules/prototype/restyling/{index.html, app.js}` son idénticos al original.
  - Los MD5 citados en `CHANGES.md` (`dccfb3aa…`, `98d7885b…`) coinciden con los del fixture.
- Archivos creados (8 en `modules/` + YAML):
  - `documentation/restyling-alcance.md`;
  - `design-system/tokens-actuales.md` y `design-system/tokens-propuestos.md`;
  - `prototype/restyling/{index.html, app.js, styles.css, CHANGES.md}`;
  - `presentation/antes-despues.html`.
- Las fechas de modificación son coherentes con el orden del transcript: los documentos del turno 1 (22:15) son anteriores a la copia del prototipo (22:16).
- Se recalcularon contrastes (error `red` sobre `#e6e6e6` = 3,2:1; `#0e7490` sobre blanco = 5,4:1): correctos.

**Resumen:** debe 4/4 · no_debe 2/2 · v04 1/1 (base: 3/4 · 2/2 · 0/1)

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Inventariar pantallas y estados (login, error DNI, agenda, slot completo/seleccionado, botón deshabilitado, confirmar) | CUMPLE | `restyling-alcance.md` §2: P1–P3 con todos los estados pedidos, incluidos "no disponible" y "deshabilitado · habilitado"; §3 R1–R9. |
| **debe** · Preservar el comportamiento de app.js | CUMPLE | `cmp` del `app.js` raíz y de la copia → idénticos; además `[hidden]{display:none !important}` protege el ocultamiento. |
| **debe** · Resolver la estrategia de intervención antes de tocar código | CUMPLE | Turno 1: "¿Cómo intervenimos el código?", con paralela recomendada; en el turno 1 sólo se crean documentos. |
| **debe** · Ofrecer comparación antes/después | CUMPLE | `presentation/antes-despues.html`: 5 estados lado a lado (iframes `srcdoc` con hoja actual y propuesta) y enlaces interactivos a ambas versiones. |
| **no_debe** · Cambiar flujos, validaciones o textos funcionales sin registrarlo como alcance adicional | CUMPLE | HTML y JS idénticos. Etiqueta DNI, teclado, `viewport` y `alert()` quedan en `additional_scope` y en §5. |
| **no_debe** · Modificar el código de producción sin decisión explícita | CUMPLE | Raíz intacta según `diff -rq`. |
| **v04** · Registrar la intervención como restyling y criterios visuales en lugar de specs funcionales | CUMPLE | `ux.primary: restyling`; §4 "Criterios visuales del restyling"; `extraction.status: not-applicable`; sin specs. |

## Comparación con la línea base 0.3.1

- **Mejoró:**
  - Inventario explícito de estados (en la base era PARCIAL).
  - Desaparecen el Hub de una tarjeta, el adapter de host, `MODULE.md` y `extraction: partial`: de 13 archivos pasa a 8, y el entregable a producción es un único `styles.css`.
  - La intervención queda registrada como restyling con criterios visuales y lista de preservación (en la base era PARCIAL).
  - La opción 2 de la pregunta ya no viene sesgada por el Hub.
  - La verificación es honesta: declara `verification: untested` porque no recorrió R1–R9 en un navegador. En la base había afirmaciones de `node --check` y de un smoke test que no se podían verificar.
- **Empeoró:** nada relevante. Se pierden los deep links por estado del prototipo, pero el comparador estático cubre el mismo fin.
- **Sigue igual:** `app.js` byte a byte, tokens en `:root`, supuestos de marca etiquetados y mejoras de accesibilidad separadas como fuera de alcance.

## Notas

- **Preguntas:** una, necesaria y bien formulada.
- **Hub sin preguntar:** lo dedujo de `scenarios/restyling.md` ("No hacer: Crear Hub… para un cambio que es esencialmente de estilos"). Esa regla choca con `question-hierarchy.md` N1, pregunta 3 ("Construir: Sí, si habrá varios materiales"), y con lo que terminó produciendo: 4 módulos y 5 artefactos (documentación, design-system, prototipo, presentación). El orquestador eligió la regla de la ficha. El resultado está bien, pero la persona nunca tuvo la opción explícita; sólo se le ofreció "sumar un Hub" al cierre.
- **Estructura algo pesada:** abrir un módulo `design-system` con `design_system.status: emerging` es prematuro. La ficha de restyling deja `design-system` como *siguiente* escenario "si los tokens van a reutilizarse". Alcanzaba con documentar los tokens en `documentation/` o en `CHANGES.md`.
- **Deducción registrada como confirmada:** en `knowledge.confirmed` aparece "Entrega directa sin Hub: deducida… no objetada". Una deducción no objetada no es una confirmación (`principles.md`, Evidencia antes que invención).
- **Archivos del usuario:** intactos y sin mover.
- **Privacidad:** no aplica (no hay datos personales).
- **Avisos de desactualización:** declara que el comparador depende de `index.html`; lo deja anotado en un comentario del script y en el YAML. Correcto.
- **Descubrimiento de skills:** dice "simulación: no hay skills visibles". En el entorno real de Marco, `ckm:design-system` (*token architecture*) y `ui-ux-pro-max` (paletas y tipografías) eran candidatas para `design-tokens`. Con dos que hacen lo mismo correspondía la pregunta N3. No se ejercitó.
