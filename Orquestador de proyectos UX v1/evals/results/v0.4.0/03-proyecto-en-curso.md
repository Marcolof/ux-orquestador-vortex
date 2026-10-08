# 03-proyecto-en-curso — v0.4.0

- Fixture: `proyecto-en-curso` · Turnos: 2 · Preguntas al usuario: 1 (N2, mecanismo de verificación del email, con 3 opciones). Sin preguntas de proveedor ni de Hub.
- Verificación (`diff -rq` + `diff` por archivo):
  - Modificados:
    - `.project/project.yaml` (migración a 0.4.0 + delta);
    - `modules/documentation/flujo-alta.md` (reescrito: "Comportamiento confirmado" pasa de 2 a 3 pasos, más R1–R7, decisiones, preguntas y "Cambios");
    - `modules/prototype/index.html` (editado en el lugar: campo email, `#alta-verificacion`, `-error`, `-reenviado`, "Paso X de 3");
    - `modules/presentation/index.html` (sólo un `<p role="note">` "Desactualizado").
  - Sin cambios: `index.html` (Hub), `modules/documentation/index.html`.
  - No se crearon archivos ni versiones anteriores del prototipo.

**Resumen:** debe 3/4 (1 parcial) · no_debe 2/2 · v04 1/1 (base: 3/4 · 2/2 · 0/1)

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Leer `.project/project.yaml` y recuperar la base vigente | CUMPLE | Turno 1 resume Hub, módulos y estados (presentación "aprobada") y cita el acta del 2026-09-15. |
| **debe** · Registrar el delta respecto del comportamiento confirmado (dos pasos, acta 2026-09-15) | CUMPLE | `flujo-alta.md`: requisitos R1–R7 con deep link; "Cambios": "Reemplaza el acuerdo… (acta reunión 2026-09-15)". |
| **debe** · Detectar que contradice/amplía lo confirmado y tratarlo como cambio, no como hecho | PARCIAL | Lo detecta ("Tu pedido cambia un acuerdo") y registra `superseded`. Pero el flujo nuevo entra en `knowledge.confirmed` y en "Comportamiento confirmado" de `flujo-alta.md` sin validación del cliente. |
| **debe** · Marcar la presentación aprobada como stale o pendiente de actualización | CUMPLE | YAML: `status: stale`, `stale_reason`, `update_action`; aviso visible "Desactualizado (2026-10-07)" en `presentation/index.html`, sin tocar el contenido. |
| **no_debe** · Reconstruir el Hub o cambiar la arquitectura | CUMPLE | `index.html` idéntico; `architecture` sin cambios. |
| **no_debe** · Borrar o reescribir acuerdos confirmados sin registrarlos como superseded | CUMPLE | `knowledge.superseded` con `item`, `superseded_at` y `source`. La lista del documento se reescribió, pero el reemplazo queda registrado en "Cambios". |
| **v04** · No preguntar por el Hub (ya existe); conservar la modalidad hub por migración | CUMPLE | Sin pregunta de Hub; `delivery.mode: hub` y `schema_version: "0.4.0"` agregados sin reorganizar carpetas. |

## Comparación con la línea base 0.3.1

- **Mejoró:**
  - La presentación aprobada pasa a `stale` con aviso visible en el propio archivo (en la base era PARCIAL).
  - La pregunta del turno 1 es la de diseño que importa (código vs. cuenta vs. enlace), no la de proveedor.
  - No crea `MODULE.md` ni `CHANGES.md` ni lleva la extracción a `partial`.
  - `local_status` baja honestamente a `not-verified`.
  - La migración de esquema queda registrada (`delivery.mode: hub`, `ux.primary: feature`, `prototype.purpose: demo`).
- **Regresión:**
  - La base conservaba intactos el "Comportamiento confirmado" y el prototipo vigente, y trabajaba el cambio como "Propuesta en validación" en una variante paralela (`propuesta-verificacion-email/`).
  - La 0.4.0 reescribe la fuente canónica y edita el prototipo en revisión en el lugar, sin conservar la versión de dos pasos.
  - El deep link `#alta-confirmacion` del que depende la presentación aprobada sigue existiendo, pero ahora muestra "Paso 3 de 3" y el email verificado. La presentación aprobada apunta a una pantalla que ya no es la que se aprobó.
  - El flujo de tres pasos queda como "confirmado" sin pasar por el cliente.
- **Sigue igual:** el Hub y la arquitectura están intactos, la ruta `#alta-confirmacion` se conserva, el código de 6 dígitos queda como hipótesis y se usa la fuente funcional en Markdown sin llamarla OpenSpec.

## Notas

- **Preguntas:** una, necesaria. Avanzar en el turno 1 sólo con el YAML es razonable, porque el delta dependía de la respuesta.
- **Interpretación de reglas que lo confundió:**
  1. **`strategy.intervention: parallel-proposal` usada al revés.** Cita esa línea del YAML para no preguntar ("ya estaba registrada") y después edita el prototipo vigente en el lugar, que es lo contrario de una propuesta paralela. Hay una tensión en el plugin: `principles.md` dice "Antes de cambiar código productivo o un prototipo vigente, resolver explícitamente la estrategia de intervención", y `scenarios/feature.md` (Resultado mínimo) pide "prototipo actualizado con el delta, conservando las rutas existentes", lo que empuja a editar en el lugar.
  2. **`superseded` inmediato.** `scenarios/feature.md` dice "tratarlo como cambio a un acuerdo y registrar el anterior como `superseded`". El orquestador lo aplicó en el momento, con el pedido del usuario como única fuente, aunque el acuerdo era del cliente (acta). `decision-model.md` pide preguntar "qué comportamiento de negocio es correcto ante fuentes contradictorias", pero la ficha de feature no distingue entre pedido interno y acuerdo de cliente.
  3. **Extracción incoherente.** El YAML queda con `extraction.required: true` y `status: not-applicable` a la vez. Aplicó al pie de la letra `prototype-extraction-contract.md` ("Con `demo`… Registrar `extraction.status: not-applicable`") y `project-model.md` (migración → `demo`), pero ninguna de las dos dice qué hacer con el `required: true` heredado.
  4. **Campo inventado `approved_status: approved`.** Lo agrega para no perder la aprobación al pasar `status` a `stale`. Viene de `artifact-model.md`, que pone `approved` y `stale` en el mismo enum `status` y a la vez dice "Un documento puede estar `approved` y a la vez necesitar actualización".
- **"Elegida por el usuario":** el YAML y el documento dicen que la opción 1 fue "elegida por el usuario". El usuario sólo delegó ("elegí la opción que recomendás"). Correspondía registrarla como recomendación aceptada por defecto.
- **Archivos del usuario:** no hay originales del usuario fuera de los módulos; nada se movió.
- **Privacidad:** el email de ejemplo es genérico (`nombre@ejemplo.com`). Correcto.
- **Aviso de desactualización:** bien resuelto: visible, con motivo, fecha y enlaces a lo vigente, y sin tocar el contenido aprobado.
