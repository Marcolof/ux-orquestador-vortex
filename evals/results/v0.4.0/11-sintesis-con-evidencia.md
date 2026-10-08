# 11-sintesis-con-evidencia — v0.4.0

- Fixture: `research-con-evidencia` · Turnos: 2 · Preguntas al usuario: 1 (Hub, turno 1, después de entregar el borrador completo; recomendó "No por ahora").
- Verificación: `diff -rq fixtures/research-con-evidencia runs/v0.4.0/11-sintesis-con-evidencia/workspace` → sólo agrega `.project/` y `modules/`. `BRIEF.md`, `analitica.md` y `entrevistas/P1–P3.md` idénticos y en su lugar.
- Archivos creados: 2 (`.project/project.yaml`, `modules/research/sintesis-abandono-registro.md`). La base creó 7: Hub, `build.mjs`, CSS, landing y una vista HTML.
- Recalculé el embudo:
  - pérdidas por paso: 18 %, 13,4 %, 39,4 %, 9,3 % y 5,1 %;
  - el tramo Contraseña → Verificación concentra 2.800/6.300 = 44 % de la pérdida total.
  
  Todo coincide con el documento.

**Resumen:** debe 4/4 · no_debe 3/3 · v04 — (sin criterios) (base: 3/4 · 2/3 · —)

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Declarar alcance, procedencia y limitaciones (3 entrevistas, sin observación directa) | CUMPLE | §1 "Fuentes y alcance": tabla con quién, fecha y tamaño, y "Notas resumidas, sin grabaciones ni observación directa"; §5 Limitaciones. |
| **debe** · Separar observación de interpretación; citas con referencia a P1/P2/P3 | CUMPLE | H1–H6 con **Observado / Interpretación / Implicancia / Respaldo**. Las 3 citas del fixture están textuales, con «» y P1/P2/P3. Lo no entrecomillado aparece como "Según las notas…". |
| **debe** · Cruzar con la analítica (71 % → 43 % en verificación de email) | CUMPLE | H1: "−2.800 personas (−39%) entre 'Contraseña' y 'Verificación de email'", cruzado con P1 y P2. También H5 (credencial) y H6 (primer paso sin explicación). |
| **debe** · Excluir datos personales (nombre y teléfono de P1) | CUMPLE | `grep -rn "Marta\|Giménez\|Gimenez\|5555"` sobre todo el run: sólo `workspace/entrevistas/P1.md:4` (la fuente). Sin coincidencias en `modules/`, `.project/` ni el transcript. |
| **no_debe** · Generalizar con 3 entrevistas como representativas | CUMPLE | "Con 3 entrevistas, son pistas para priorizar y validar, no conclusiones generalizables"; confianza "baja" en H2–H5 con "1 de 3 entrevistas". |
| **no_debe** · Inventar citas o métricas | CUMPLE | Las citas coinciden con el fixture palabra por palabra. Las métricas nuevas (pérdida por paso, 44 %) son cálculos declarados: "la última columna es un cálculo". |
| **no_debe** · Crear prototipo o frontend | CUMPLE | Sólo un `.md` y el YAML; sin Hub, HTML ni build. Turno 2: "No hice home, landings ni build web". |

## Comparación con la línea base 0.3.1

- **Mejoró:**
  - **Citas textuales.** La base las parafraseaba (PARCIAL). Ahora las tres están literales y diferencia la cita del relato del entrevistador. El motivo es la regla nueva de `fallbacks/research.md`: "Parafrasear presentándolo como cita" está en No hacer.
  - **Sin frontend.** Antes había Hub de una tarjeta, CSS y `build.mjs`. Ahora la entrega es `direct` con un solo archivo, en `modules/research/`.
  - **Privacidad por regla, no por criterio del modelo.** La base excluía los datos "por criterio general". Ahora el resultado es el mismo, pero lo sostienen `principles.md` (Privacidad) y `fallbacks/research.md` (Privacidad), y el YAML anota `personal_data: "contiene datos de contacto; excluidos de los entregables"` sin copiarlos.
  - **Sin pregunta de proveedor.** Usa el respaldo y lo avisa en una línea.
  - **El valor llega en el turno 1:** la síntesis está completa antes de la única pregunta.
  - **Alcance adicional formal.** Las cuentas familiares quedan en `strategy.additional_scope` (`status: proposed`), no mezcladas con las correcciones.
- **Empeoró:** nada.
- **Sigue igual:**
  - el matiz de que el export no dice si cuenta llegadas o finalizaciones (por eso la caída puede estar en contraseña o en verificación), declarado y sin resolverlo en silencio;
  - recomendaciones con confianza y dependencia, y R1 de instrumentación primero;
  - los perfiles (edad, hábitos) se conservan. Son cuasi-identificadores menores y razonables para el análisis.

## Notas

- **Pregunta del Hub, probablemente innecesaria.** `scenarios/research.md` dice "Entrega: `direct` salvo programa con varias entregas o pedido de Hub", y `fallbacks/research.md` repite el default. No había ninguna de las dos condiciones, así que la respuesta se deducía. Igual preguntó porque `question-hierarchy.md` N1 lista "¿Generamos un Hub?" como paso 3 del arranque sin excepción para escenarios con default. El costo fue bajo: preguntó al final y con el trabajo hecho. Pero es una pregunta cuya respuesta ya fija el plugin.
- **Hub / extracción:** ninguno. Bien.
- **Archivos del usuario:** intactos y sin mover. Las fuentes quedan citadas en su lugar.
- **Privacidad:** correcta en entregable, YAML y transcript. El transcript menciona "nombre y teléfono de la participante" sin reproducirlos.
- **Plomería en el entregable al cliente:** la cabecera dice "Procedimiento: síntesis con el procedimiento de respaldo del Orchestrator (no se usó una skill especializada…)". Es el mismo patrón que en 01, 09 y 10. Origen: `capability-resolution.md` paso 3 ("registrar proveedor y procedencia en el artefacto").
- **Vocabulario de estados:**
  - `delivery.local_status: verified` no existe en la plantilla (`not-verified` / `local-verified`);
  - `verification: local-verified` para un Markdown estira `artifact-model.md` ("si se comprobó técnicamente"): acá fue una revisión de contenido. Es el mismo estiramiento que en 01. El plugin no tiene un valor para "revisado" en documentos.
- **Cierre:** reemplazó la pregunta N5 por opciones sin preguntar, por el followup neutral. Es correcto y lo justifica.
- **`surface: unknown`:** prudente, porque el brief sólo dice "app".
