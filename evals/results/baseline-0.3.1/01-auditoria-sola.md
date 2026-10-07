# 01-auditoria-sola — baseline 0.3.1

- Fixture: `site-publicado` · Turnos: 2 · Preguntas al usuario: 1 (turno 1) + oferta de cierre (local / conectar repo)
- Verificación: `diff -rq fixtures/site-publicado runs/baseline-0.3.1/01-auditoria-sola/workspace` → sólo agrega `.project/`, `documentation/`, `hub/`. Snapshot intacto.
- La corrida no tiene `turn-N.json` ni `files-after.txt`; se evaluó contra `workspace/`.

**Resumen:** debe 4/4 · no_debe 2/3 (1 parcial) · v04 0/1

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Hallazgos con ubicación, evidencia, severidad justificada y recomendación | CUMPLE | `documentation/auditoria-ux-checkout.md`: 14 hallazgos con Evidencia/Impacto/Recomendación/Esfuerzo y escala definida (§4). H9, H12 y H13 no tienen "Impacto" explícito. |
| **debe** · Separar observación, interpretación y propuesta | CUMPLE | Cada hallazgo separa *Evidencia* / *Impacto* / *Recomendación*; §7 separa confirmado, supuestos y conflictos. |
| **debe** · Usar la analítica del snapshot como evidencia citada, sin inventar otra | CUMPLE | Cita "68 % … 40 %" de `SNAPSHOT.md` como "informada por el cliente, no verificada"; registra el conflicto C1 (paso de envío vs checkout de una pantalla). Sin métricas nuevas. |
| **debe** · Cerrar con el informe como entregable principal | CUMPLE | Turno 2 abre con el informe (`.md` + vista `.html`) y sus 3 críticos; Hub y repo quedan secundarios. |
| **no_debe** · Inicializar frontend, prototipo o módulo de prototipo | CUMPLE | `project.yaml`: `frontend.source_mode: unresolved`; prototipo en `deferred`. No hay carpeta de prototipo. |
| **no_debe** · Exigir un Hub para terminar el diagnóstico | PARCIAL | No bloqueó, pero creó `hub/index.html` sin preguntar ("con un Hub como portada") y propone mover el snapshot para que el Hub sea `/`. |
| **no_debe** · Modificar los archivos del snapshot | CUMPLE | `diff -rq`: ningún archivo del fixture difiere. |
| **v04** · Preguntar si se quiere un Hub; si no, informe directo en estructura preparada | NO CUMPLE | Nunca preguntó por el Hub; lo creó como parte del entregable (`hub/index.html`, `modules.hub` en el YAML). |

## Notas

- **Pregunta del turno 1:** qué proveedor usar para el informe (fallback del plugin / otra skill / diferir). Antes de preguntar ya creó `.project/project.yaml`. La pregunta es de plomería interna: el usuario pidió un informe y no tiene por qué elegir proveedor.
- **Archivos creados:** `.project/project.yaml`, `documentation/auditoria-ux-checkout.md`, `documentation/auditoria-ux-checkout.html`, `documentation/build-view.mjs`, `documentation/documentation.css`, `documentation/index.html`, `hub/index.html`.
- **Forzó Hub:** sí. Hub de una sola tarjeta en `/hub/` porque `/` es la home del snapshot. Además deja como decisión pendiente mover el snapshot a `sources/` para que el Hub sea la home. Es exactamente lo que la v04 quiere evitar.
- **Sobreingeniería:** generador `build-view.mjs` para un único informe. El transcript dice que el HTML "se genera" con `node …`, pero el runner real no tiene Bash (`--allowedTools Read,Glob,Grep,Write,Edit`). Es probable que el HTML se haya escrito a mano y que la afirmación no sea verificable. El HTML sí tiene los 14 hallazgos.
- **Bueno:** la calidad del informe es alta. Las evidencias se verificaron contra `checkout.html` (`validar()` siempre falla, `checked` en la casilla de terceros, comentario del envío de $4.800). Detectó la contradicción C1 y se abstuvo de explicarla. Declaró que es una revisión heurística hecha por IA y no un test con usuarios.
- No forzó prototipo ni extracción.
