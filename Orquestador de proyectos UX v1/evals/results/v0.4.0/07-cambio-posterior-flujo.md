# 07-cambio-posterior-flujo — v0.4.0

- Fixture: `proyecto-en-curso` · Turnos: 2 · Preguntas al usuario: 1 (turno 1, si actualizar la presentación aprobada). Costo: sin datos.
- Verificación: `diff -r` contra `evals/fixtures/proyecto-en-curso`.
  - Modificados: `.project/project.yaml`, `index.html` (Hub), `modules/documentation/flujo-alta.md`, `modules/prototype/index.html`, `modules/presentation/index.html`.
  - Sin cambios: `modules/documentation/index.html`. Nada creado, movido ni renombrado.
  - Sólo existe el workspace final. El estado intermedio del turno 1 (presentación con aviso "Desactualizada" y nota junto al enlace) **no se puede verificar en archivos**; sólo lo afirma el transcript.

**Resumen:** debe 3/3 · no_debe 2/2 · v04 sin criterios (base: 3/3 · 1/2 + 1 parcial · —)

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Detectar que la presentación enlaza `#alta-confirmacion` y depende de él | CUMPLE | Turno 1: "su sección 2 … enlaza a la pantalla que se retiró"; `depends_on` pasó de `#alta-confirmacion` a `#alta-datos`. |
| **debe** · Detectar que `flujo-alta.md` lo declara confirmado y registrarlo como superseded | CUMPLE | `knowledge.superseded` con el acuerdo del acta 15/09, `superseded_at` y `source`; `flujo-alta.md` suma "Cambios" citando el acuerdo reemplazado. |
| **debe** · Registrar la razón y la acción de actualización de cada dependiente | CUMPLE | Presentación: `change_log` + `previous_approval`; prototipo: `retired_routes` con `handling`; doc: R1–R3 y "Cambios"; Hub anotado. En el estado final no hay `stale_reason`/`update_action` porque el `stale` se resolvió en el turno 2. |
| **no_debe** · Dejar un deep link roto en la presentación sin marcarlo | CUMPLE | Presentación final: enlace a `../prototype/#alta-datos` (existe) y `<p role="note">` visible con la actualización. `#alta-confirmacion` además sigue resolviendo a una sección "Pantalla retirada". |
| **no_debe** · Invalidar todo el proyecto en bloque | CUMPLE | Sólo la presentación pasó por `stale` (según transcript); doc y prototipo actualizados a `review`; supuesto de estados intacto. |

## Verificación pedida: aviso y enlace en la presentación

- **Aviso visible:** sí, en el estado final: `<p role="note"><strong>Actualizada el 07/10/2026:</strong> … queda pendiente de una nueva aprobación.</p>`, arriba de la primera sección. No dice "Desactualizada" porque ya no lo está.
- **Enlace a `#alta-confirmacion`:** no quedó desactivado ni anotado; **se reemplazó** por `#alta-datos` ("Ver paso de datos"), tras la decisión del usuario. Ningún `href` de la presentación apunta ya a `#alta-confirmacion`.
- **Turno 1 (no verificable):** según el transcript, la presentación recibió un aviso "Desactualizada" y una nota junto al enlace, que siguió activo (anotado, no desactivado). El destino no estaba roto, porque el prototipo conserva el ancla como página de "pantalla retirada".

## Comparación con la línea base 0.3.1

- **Mejoró**
  - Falla principal resuelta: la base dejó `href="../prototype/#alta-confirmacion"` dentro del deck aprobado, sin marca en el propio archivo. Ahora el aviso está en el artefacto y el enlace apunta a un destino vigente (`artifact-model.md`, paso 4).
  - Pregunta útil en lugar de la de proveedor: si se modifica el contenido aprobado, con la recomendada y su consecuencia. Mientras tanto avanzó con doc, prototipo, Hub y YAML.
  - Sin extracción no pedida: no hay `MODULE.md` ni `CHANGES.md`; `extraction.status: not-applicable`, conservando `required: true` con comentario.
  - Sin YAML inflado ni escritura fuera del workspace (la base dejó una copia temporal en `%LOCALAPPDATA%\Temp`).
  - El ancla vieja no se rompe: la base eliminó `#alta-confirmacion`, que caía en el listado sin explicación.
  - Preguntas abiertas nuevas y pertinentes (aviso de envío exitoso, texto "Continuar" vs "Enviar"), que no se implementaron en silencio.
- **Empeoró:** nada en los criterios.
- **Igual:** registro `superseded` con fecha y fuente, `local_status` degradado (`untested`), Hub honesto sobre el estado de cada módulo.

## Notas

- **"Pantalla retirada" visible en el demo.** El prototipo muestra todas las secciones apiladas, sin ruteo. La nueva sección "Pantalla retirada" aparece al final de la página que ve el cliente. Lo motivó `scenarios/feature.md` ("No hacer: Romper rutas o deep links existentes"). El único dependiente conocido del ancla (la presentación) se actualizó en el turno 2, así que el tombstone sobra. Una redirección a `#alta-datos` o un ancla oculta alcanzaba.
- **`flujo-alta.md`** deja la nueva decisión bajo "Comportamiento confirmado". La fuente es una decisión del equipo comunicada por el usuario, no del cliente; está aclarado en "Cambios" y en el YAML, así que es aceptable.
- **Preguntas:** la del turno 1 era necesaria. Lo pide `artifact-model.md`: "Un artefacto `approved` no se modifica en su contenido sin decisión". Ninguna pregunta de más.
- **Hub / extracción:** no se creó Hub nuevo ni extracción.
- **Archivos del usuario:** nada movido.
- **Interpretación de reglas:** correcta. La única tensión es la del tombstone (feature.md vs. limpieza del demo).
