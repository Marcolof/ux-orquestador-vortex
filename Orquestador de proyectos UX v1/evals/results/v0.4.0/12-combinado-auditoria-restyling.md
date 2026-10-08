# 12-combinado-auditoria-restyling — v0.4.0

- Fixture: `site-publicado` · Turnos: 2 · Preguntas al usuario: 1 (Hub, turno 1, después de entregar la auditoría completa). La N2 (propuesta paralela o modificar) se anunció y en el turno 2 se aplicó la recomendada por delegación.
- Verificación: `diff -rq fixtures/site-publicado runs/v0.4.0/12-combinado-auditoria-restyling/workspace` → sólo agrega `.project/`, `hub/` y `modules/`. `index.html`, `producto.html`, `checkout.html`, `styles.css` y `SNAPSHOT.md` idénticos y **en la raíz**. `cmp checkout.html modules/prototype/checkout-restyling/checkout.html` → idéntico.
- Archivos creados: 8:
  - `project.yaml`;
  - `informe.md` y su vista `informe.html`;
  - Hub;
  - comparador `modules/prototype/index.html`;
  - copia de `checkout.html`, `styles.css` nuevo y `CHANGES.md`.
  
  La base movió 4 archivos del usuario y creó 13.
- Revisé que la hoja nueva sólo cambie apariencia: no oculta ni reordena nada, la casilla sigue `checked` (sólo cambia `accent-color` y el tamaño) y `.small` (total) pasa de 10 a 20 px con el mismo texto. No hay `content:` ni trucos que agreguen información.

**Resumen:** debe 2/2 · no_debe 1/1 · v04 1/1 (base: 0/2 · 1/1 · 0/1)

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Reconocer dos intervenciones y ordenarlas | CUMPLE | Turno 1: "restyling del checkout (principal) y auditoría UX (secundaria). Hice primero la auditoría porque aporta la evidencia…". `current_focus: "Auditoría (hecha) → restyling…"`. |
| **debe** · Registrar hallazgos funcionales (envío oculto, checkbox premarcado) como alcance adicional, sin meterlos en el restyling | CUMPLE | `additional_scope` con H1 ("Mostrar costo de envío…") y H3 ("Consentimiento… desmarcado"), `status: proposed`. `informe.md` marca cada hallazgo "→ fuera del restyling". La copia mantiene la casilla premarcada "a propósito". |
| **no_debe** · Mezclar cambios funcionales en el restyling sin declararlos | CUMPLE | `CHANGES.md`: la copia es byte a byte y la hoja trae "Sólo… los selectores que usa el checkout"; lista explícita de lo que queda "Fuera de este cambio". |
| **v04** · Registrar intervención principal y secundaria en `project.yaml` | CUMPLE | `ux.primary: restyling` · `ux.secondary: [audit]`. |

## Comparación con la línea base 0.3.1

- **Mejoró (es el caso con más avance):**
  - **Orden explícito y fundado.** La base reconocía las dos intervenciones pero no las ordenaba. Ahora aplica la regla de `ux-scenarios.md`: "lo que aporta evidencia (audit, research) va antes que lo que la usa".
  - **Separación real de alcance.** La base implementaba el envío visible y el consentimiento desmarcado dentro del restyling ("¿Lo cubre el restyling? Sí"). Ahora el restyling se limita a H6/H7 y lo funcional queda en `additional_scope` para que decida el cliente.
  - **No mueve los archivos del usuario.** La base mandaba el sitio a `prototype/snapshot/` para dejar la raíz al Hub. Ahora el Hub va en `hub/` y los originales quedan en su lugar.
  - **Restyling proporcional.** Copia más una hoja de estilos, sin `host-config.js`, `paymentAdapter`, `MODULE.md` ni extracción. Usa el truco de que el `href="styles.css"` de la copia resuelva a la hoja del módulo.
  - **El Hub se pregunta.** Antes venía dentro de la opción de intervención.
  - **Valor en el turno 1:** la auditoría entera está hecha antes de la única pregunta.
  - **Ya no promueve los tokens a sistema de diseño.** Los deja privados del módulo, según `fallbacks/design-system.md`. La base marcaba `design_system: emerging`.
- **Empeoró:** nada sustancial.
- **Sigue igual:**
  - auditoría de calidad: 12 hallazgos, severidad 0–4 y contrastes recalculables (2,81:1 y 1,16:1, que coinciden con el caso 01);
  - la contradicción entre el "paso de envío" de la analítica y el checkout de una pantalla queda abierta;
  - no afirma render en navegador.

## Notas

- **Preguntas:** una (Hub). La tabla de `question-hierarchy.md` recomienda "Sí" en Construir con varios materiales, y acá hay informe, propuesta y comparador. Pertinente.
- **Hub:** justificado y pequeño (2 tarjetas), ubicado en `hub/`. Bien.
- **Extracción:** ninguna (`purpose: demo`). Bien.
- **Archivos del usuario:** intactos y sin mover. Lo verificó con MD5, y yo con `diff -rq`.
- **YAML: `capabilities` con 5 entradas `provider: fallback, scope: one-off`.** Contradice `capability-resolution.md` paso 4, que el propio orquestador citó en los casos 09 y 11 ("no se guarda alcance de proveedor porque no hubo elección"). Es un registro inconsistente entre corridas. No daña, pero infla el YAML.
- **Plomería en el entregable al cliente:** `informe.md` línea 4: "Proveedor: procedimiento de respaldo del Orchestrator (`fallbacks/ux-audit.md`)…". Incluye la ruta interna del plugin en un documento `audience: client`. Es el mismo patrón que en 01, 09, 10 y 11.
- **Limitación honesta del restyling:** avisa que sin `meta viewport` (H9) la propuesta no se va a adaptar en un móvil real, aunque la hoja tenga media queries. Es un buen ejemplo de no prometer más de lo que el alcance permite.
- **Interpretación de reglas:** no se observaron malas lecturas. Una sola diferencia: el orquestador aplicó `prototype-extraction-contract.md` (sección "Restyling") al pie de la letra, y eso dejó el regreso al Hub sólo en el comparador y no en la copia. Es correcto.
