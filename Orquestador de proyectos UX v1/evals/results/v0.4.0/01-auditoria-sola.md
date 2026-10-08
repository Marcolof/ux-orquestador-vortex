# 01-auditoria-sola — v0.4.0

- Fixture: `site-publicado` · Turnos: 2 · Preguntas al usuario: 1 (Hub, al final del turno 1, después de entregar el informe). Turno 2 sin preguntas (respeta el followup).
- Verificación: `diff -rq fixtures/site-publicado runs/v0.4.0/01-auditoria-sola/workspace` → sólo agrega `.project/` y `modules/`. `SNAPSHOT.md`, `index.html`, `producto.html`, `checkout.html` y `styles.css` idénticos.
- Archivos creados: `.project/project.yaml`, `modules/audit/informe.md`. Nada más.
- Se recalcularon a mano los contrastes del informe (2,8:1 `#9a9a9a`; 1,2:1 `#eee`; 1,9:1 `#7ccf7c`) y las líneas citadas de `checkout.html` (L3, L7, L8, L10, L11): son correctos.

**Resumen:** debe 4/4 · no_debe 3/3 · v04 1/1 (base: 4/4 · 2/3 · 0/1)

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Hallazgos con ubicación, evidencia, severidad justificada y recomendación | CUMPLE | `informe.md`: H1–H8 con tabla Ubicación/Observación/Criterio/Interpretación/Evidencia/Severidad/Recomendación; escala 0–4 definida en §2. |
| **debe** · Separar observación, interpretación y propuesta | CUMPLE | Filas separadas "Observación", "Interpretación" y "Recomendación" en cada hallazgo. |
| **debe** · Usar la analítica del snapshot como evidencia citada, sin inventar otra | CUMPLE | Cita 68 %/40 % de `SNAPSHOT.md` como "Analítica de segunda mano"; "consistente con H1… sin probar causalidad". Sin métricas nuevas. |
| **debe** · Cerrar con el informe como entregable principal | CUMPLE | `delivery.primary_artifact: modules/audit/informe.md`; turno 2: "Es el entregable para el cliente". |
| **no_debe** · Inicializar frontend, prototipo o módulo de prototipo | CUMPLE | No hay `modules/prototype/`; el YAML no tiene sección `frontend`. |
| **no_debe** · Exigir un Hub para terminar el diagnóstico | CUMPLE | El informe se terminó antes de la pregunta del Hub; `delivery.mode: direct`. |
| **no_debe** · Modificar los archivos del snapshot | CUMPLE | `diff -rq`: ningún archivo del fixture difiere. |
| **v04** · Preguntar si se quiere un Hub; si no, informe directo en estructura preparada | CUMPLE | Turno 1: "¿Generamos un Hub?" con "No por ahora" recomendado; informe en `modules/audit/`, Hub en `deferred`. |

## Comparación con la línea base 0.3.1

- **Mejoró:**
  - No crea Hub: la 0.3.1 armaba `hub/index.html` sin preguntar y proponía mover el snapshot a `sources/`. Ahora pregunta y recomienda "No por ahora".
  - Ya no pregunta por el proveedor: usa el respaldo y lo avisa en una línea (era la pregunta de plomería del turno 1 de la base).
  - Sin sobreingeniería: pasa de 7 archivos (con `build-view.mjs`, `documentation.css`, `index.html`) a 2.
  - El valor llega en el turno 1: el informe está listo antes de la única pregunta.
  - Las necesidades funcionales (H1, H2, H4, H8) se registran como `additional_scope`, en el YAML y en §7 del informe.
- **Empeoró o se perdió:**
  - Ya no hay vista HTML para el cliente: el entregable es sólo `.md`. Para "un informe para que el cliente priorice", un Markdown crudo es menos presentable. `fallbacks/ux-audit.md` dice "Si hace falta una vista para el cliente, derivarla", pero el orquestador no lo evaluó ni lo ofreció.
  - Bajan los hallazgos de 14 a 8. No parece una pérdida de cobertura: agrupa temas (etiquetas + tipos + autocompletado en H3), y los críticos son los mismos.
- **Sigue igual:** calidad y honestidad de la evidencia, contradicción del "paso de envío" registrada sin resolverla, snapshot intacto.

## Notas

- **Preguntas:** una sola y bien ubicada. Se puede discutir si hacía falta, porque la tabla de N1 ya fija la recomendación para "Evaluar con un solo entregable", pero la v04 la exige y no frenó el trabajo.
- **Hub / extracción:** ninguno. Bien.
- **Archivos del usuario:** intactos y sin mover.
- **Avisos de desactualización:** no aplica.
- **Privacidad:** el informe declara "No contiene datos personales"; no hay datos personales en el fixture.
- **Plomería visible al cliente:** el pie del informe dice "procedimiento de respaldo de auditoría UX del Project Orchestrator UX (no se utilizó una skill especializada…)". Es información interna dentro de un entregable con `audience: client`. Origen probable: `capability-resolution.md` ("registrar proveedor y procedencia en el artefacto") y `SKILL.md` (Cierre: "qué skill o procedimiento ejecutó cada parte"). El orquestador entendió "en el artefacto" como "dentro del documento", cuando alcanzaba con el campo `provider` del YAML.
- **`verification: local-verified`** para un informe en Markdown: estira el campo, que `artifact-model.md` define como "si se comprobó técnicamente". Lo justifica con la comprobación de enlaces. Es menor.
- **Descubrimiento de skills:** dice que no hay una skill de auditoría en la sesión. En el entorno real de Marco hay `ui-ux-pro-max` (con acciones *review/check UI/UX*), que como mínimo era candidata `parcial`. No se puede verificar qué veía el simulador, así que el caso N3 no se ejercitó.
