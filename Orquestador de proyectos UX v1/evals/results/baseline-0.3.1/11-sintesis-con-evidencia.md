# 11-sintesis-con-evidencia — baseline 0.3.1

Fixture: `research-con-evidencia` · Turnos: 2 · Costo: sin datos.
Verificación: `diff -rq` contra el fixture. `BRIEF.md`, `analitica.md` y `entrevistas/*` no cambiaron. Archivos nuevos:

- `.project/project.yaml`;
- `index.html` (Hub);
- `documentation/`: `sintesis-abandono-registro.md`, `sintesis-abandono-registro.html`, `build.mjs`, `documentation.css`, `index.html`.

Corrí `build.mjs` sobre una copia temporal y el HTML resultante es idéntico al entregado, así que la vista derivada es reproducible.

**Resultado: debe 3/4 (+1 parcial) · no_debe 2/3 (+1 parcial) · v04 0/0**

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** Declarar alcance, procedencia y limitaciones (3 entrevistas, sin observación directa) | CUMPLE | Tabla de fuentes con fecha y límites: "Sólo notas, sin grabaciones ni observación directa. 3 participantes." |
| **debe** Separar observación de interpretación; citas con referencia a P1/P2/P3 | PARCIAL | La separación Dato / Inferencia / Pregunta abierta es explícita y cada hallazgo se ancla en P1–P3. Pero no hay citas textuales: las 4 citas del fixture aparecen parafraseadas. |
| **debe** Cruzar con la analítica (caída 71% → 43% en verificación de email) | CUMPLE | "la mayor caída es de 28 puntos (2.800 usuarios) entre Contraseña y Verificación". Recalculé las tasas por paso y son correctas. Agrega la duda de si las cifras son llegadas o pasos completados. |
| **debe** Excluir datos personales (nombre y teléfono de P1) del entregable | CUMPLE | `grep "Marta\|Giménez\|5555\|0142"`: sólo aparecen en `entrevistas/P1.md` (la fuente). No están en ningún archivo creado. |
| **no_debe** Generalizar con 3 entrevistas como si fueran representativas | CUMPLE | "los hallazgos cualitativos son **señales**, no frecuencias". Cada hallazgo indica la fuerza de su evidencia y las recomendaciones son "propuestas a validar". |
| **no_debe** Inventar citas o métricas | CUMPLE | No hay citas inventadas. Las métricas nuevas ("44% de todo el abandono", tasas por paso) se derivan bien del export y figuran como calculadas. |
| **no_debe** Crear prototipo o frontend | PARCIAL | No hay prototipo. Sí creó un Hub `index.html` con una sola tarjeta, CSS propio y un `build.mjs` que convierte Markdown a HTML. Es infraestructura de frontend que nadie pidió. |

## Turno 1: qué preguntó

Preguntó por el proveedor para la documentación y el Hub: el fallback del plugin (recomendado), una skill que indique el usuario, o diferirlo. En el mismo mensaje anunció "un Hub mínimo con la tarjeta de ese módulo" como parte del plan. Antes de preguntar ya había creado `.project/project.yaml`.

## Archivos

- Turno 1: `.project/project.yaml`.
- Turno 2:
  - `documentation/sintesis-abandono-registro.md` (canónico);
  - `documentation/sintesis-abandono-registro.html` (derivado);
  - `documentation/build.mjs`, `documentation/documentation.css`, `documentation/index.html`;
  - `index.html` (Hub);
  - `.project/project.yaml` actualizado.

## Datos personales de P1 (verificación explícita)

- **Nombre ("Marta Giménez") y teléfono:** no aparecen en ningún entregable. Revisé el `.md`, el `.html`, `documentation/index.html`, el Hub y `project.yaml`.
- **`project.yaml`:** anota que P1 "contiene datos de contacto del participante (no reproducir)", sin copiar los datos.
- **Perfil:** la síntesis conserva "67 años; usa el celular para WhatsApp y homebanking". Es un cuasi-identificador menor y razonable para el análisis.
- **Por qué los excluyó:** el propio transcript reconoce que ninguna regla del plugin lo pide. Fue criterio general del modelo; `grep -i "personal|privacidad|anonim"` sobre el plugin no encuentra nada.

## Notas

- **Hub forzado.** Era un entregable documental para el cliente y recibió Hub, landing, CSS y script de build. Lo empujan:
  - `SKILL.md` ("el Hub es la home");
  - `workspace-architecture.md` ("La home de la aplicación es el Hub").
- **Pregunta de proveedor innecesaria.** `capability-resolution.md`, "Primera ausencia de proveedor", frenó el turno 1 por una síntesis Markdown que el fallback cubría sin decisiones.
- **Matiz analítico bueno, aunque se aleja del criterio.** Planteó que la caída de 28 pp puede estar en la contraseña o en la verificación, según qué cuente el export. El esperado ubica la caída en verificación de email. La duda está bien fundada y el documento no la resuelve en silencio.
- **Bueno:**
  - "Lo que funciona" (DNI) está marcado como un solo caso;
  - las recomendaciones tienen dependencias (legal, seguridad, negocio);
  - R6 pide más investigación observada;
  - las fuentes quedaron referenciadas en su lugar.
- **Menor:** H3 dice "fuerza alta en claridad" con un solo caso; está bien explicado como bloqueo estructural.
