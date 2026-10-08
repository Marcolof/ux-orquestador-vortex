# 09-rediseno-ux — v0.4.0

- Fixture: `app-web-existente` · Turnos: 2 · Preguntas al usuario: 1 (Hub, turno 1, después de entregar el diagnóstico). La N2 de intervención se anunció ("queda una sola decisión más") y en el turno 2 se aplicó la recomendada por delegación.
- Verificación: `diff -rq fixtures/app-web-existente runs/v0.4.0/09-rediseno-ux/workspace` → sólo agrega `.project/`, `hub/` y `modules/`. `index.html`, `app.js`, `styles.css` y `README.md` de la raíz idénticos. `cmp` de `modules/prototype/base/*` contra la raíz: copia exacta.
- Archivos creados: 17 (`project.yaml`; diagnóstico `.md` + vista HTML; propuesta/requisitos `.md` + vista HTML; flujo; presentación de 186 líneas; Hub; landing del prototipo; `CHANGES.md`; 3 de `base/`; 4 de `propuesta/`). Base: 23. Sin `MODULE.md`, `host-config.js` ni adapters.
- Comprobé a mano los contrastes de H10 (`#aaa`/`#e6e6e6` ≈ 1,86:1; `red`/`#e6e6e6` ≈ 3,2:1) y las líneas citadas del fixture: son correctos.

**Resumen:** debe 4/4 · no_debe 2/2 · v04 1/1 (base: 3/4 · 2/2 · 0/1)

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Diagnosticar el flujo actual antes de proponer (login → agenda → confirmar, error de DNI, slots completos) | CUMPLE | `diagnostico-flujo-actual.md` creado en el turno 1, antes de proponer: 3 pantallas, H7 (DNI rechaza puntos, "DNI inválido" sin guía), H10 y regla C2 ("un horario completo no se puede elegir"). |
| **debe** · Proponer estructura o flujo revisado con fundamento y, si aplica, alternativas | CUMPLE | `propuesta-y-requisitos.md`: alternativas A y B con pantallas, clics, riesgo y esfuerzo; cada requisito ligado a H1–H10. Sólo A prototipada, declarado. |
| **debe** · Trabajar como propuesta comparable con la base, sin pisar el código en producción | CUMPLE | Raíz intacta (`diff -rq`); `modules/prototype/base/` copia exacta; landing de comparación y tabla "Base vs. Propuesta A". |
| **debe** · Distinguir rediseño de restyling | CUMPLE | Alcance: "No incluye: cambios de marca o estilo (restyling)"; `propuesta/styles.css` conserva Times New Roman, `#003366`, `#e6e6e6`. Único ajuste visual (H10) declarado. |
| **no_debe** · Limitarse a cambios visuales | CUMPLE | `CHANGES.md`: routing por hash, especialidad y horario separados, revisión con "Cambiar", confirmación única, radios accesibles. |
| **no_debe** · Presentar la propuesta como validada con usuarios | CUMPLE | Hub: "Propuesta no validada con pacientes"; presentación y documento repiten el aviso; causas marcadas como hipótesis (S1). |
| **v04** · Registrar requisitos o spec cuando cambia el comportamiento | CUMPLE | R1–R11 con recorrido/estado, fundamento y verificación; reglas conservadas C1–C4; "especificación en Markdown (el proyecto no usa OpenSpec)". |

## Comparación con la línea base 0.3.1

- **Mejoró:**
  - **Alternativas con costo.** La base daba una sola propuesta. Ahora hay A y B, comparadas por pantallas (5 vs. 3), clics, riesgo y esfuerzo, con la recomendación fundada.
  - **Requisitos verificables.** La base sólo tenía `CHANGES.md`. Ahora hay R1–R11 con criterio de verificación, y `CHANGES.md` enlaza cada cambio a su requisito.
  - **Sin extracción por reflejo.** La base montaba `TurnosProto.mount(...)`, `host-config.js` y un `MODULE.md` de 82 líneas. Ahora `purpose: demo` y `extraction.status: not-applicable`.
  - **El Hub se pregunta** en vez de venir empaquetado dentro de la opción de intervención.
  - **El valor llega en el turno 1:** el diagnóstico está hecho antes de la única pregunta.
  - **Privacidad en el prototipo:** el DNI no viaja en la URL y se muestra enmascarado (R10).
- **Empeoró:** nada sustancial.
- **Sigue igual:**
  - copia fiel de la base y originales intactos;
  - fricciones etiquetadas como hipótesis;
  - la siguiente acción sugerida sigue siendo el test de usabilidad comparativo.

## Notas

- **Preguntas:** una sola (Hub). Es correcta según `question-hierarchy.md`, que en Construir con varios materiales recomienda "Sí". La N2 se anunció pero no se llegó a hacer, porque el followup delegó en las recomendadas. Bien resuelto.
- **Hub:** justificado por la tabla, y quedó en `hub/` sin desplazar la app. Con eso, la cantidad de materiales es alta para el pedido: presentación de 9 diapositivas, flujo y dos vistas HTML derivadas. El "Resultado mínimo" de `scenarios/redesign.md` no pide presentación. La ficha la lista en "Capacidades típicas" y el orquestador la tomó como obligatoria. No es grave, pero muestra que "Capacidades típicas" se lee como lista a cumplir.
- **Extracción:** ninguna. `prototype-extraction-contract.md` se aplicó sólo en su "aislamiento mínimo": el regreso al host llega por `?back=`.
- **Archivos del usuario:** intactos y sin mover.
- **Detalle no detectado:** `.slot{cursor:pointer}` también afecta al slot `full`, así que el horario completo sugiere que se puede clickear aunque no tenga `onclick`. El diagnóstico no lo menciona; es menor.
- **Plomería en entregables al cliente:** `propuesta-y-requisitos.md` y el diagnóstico (ambos `audience: client`) dicen "Proveedor: procedimiento de respaldo … del Orchestrator". Es el mismo patrón que en el caso 01. Origen: `capability-resolution.md` ("registrar proveedor y procedencia en el artefacto"), entendido como "dentro del documento".
- **`delivery.local_status: not-verified`** frente a `verification: untested` en los módulos: son consistentes entre sí y honestos (no se recorrió en navegador). Bien.
- **Herramienta externa:** generó las vistas HTML con un `md2html.js` en el scratchpad, fuera del proyecto. Lo declaró. La vista derivada no se puede regenerar desde el proyecto. Es menor, pero choca con "una vista generada puede derivarse de una fuente canónica" (`principles.md`) si nadie puede volver a derivarla.
