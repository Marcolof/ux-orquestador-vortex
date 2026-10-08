# Modelo de contexto y fuentes

El contexto puede llegar en cualquier momento: requerimientos, tickets, documentos, capturas, URLs, código, prototipos, Figma, notas, referencias visuales o feedback.

## Source set

Para cada fuente relevante registrar, en el artefacto apropiado o de forma resumida en `project.yaml`:

- tipo y ubicación;
- fecha o versión si se conoce;
- para qué decisión sirve;
- confiabilidad o autoridad relativa;
- contradicciones y vigencia.

Si una fuente es el repositorio externo del que nace el proyecto, registrar además su clasificación, snapshot e `IMPORT-MAP.md`. Después de la importación, la copia local es la superficie de trabajo y el origen queda sólo como procedencia hasta que el usuario solicite una actualización controlada.

No mover, renombrar ni duplicar archivos recibidos o existentes del usuario. Referenciarlos desde su ubicación actual o copiar una versión cuando el proyecto necesite preservar un snapshot o trabajar localmente sobre una fuente externa. En ese caso, registrar origen, versión y cambios según `source-strategy.md`.

## Capas de contexto

- **Metodología:** principios del Orchestrator.
- **Cliente:** marca, accesibilidad, contenido, patrones y restricciones compartidas.
- **Proyecto:** estado, stack, decisiones, repositorio y artefactos concretos.
- **Pedido actual:** requerimiento, urgencia, alcance y nueva evidencia.

La regla de cliente no reemplaza una decisión específica del proyecto, y una referencia visual no confirma por sí sola un comportamiento funcional.

## Clasificación de conocimiento

- `confirmed`: explícito en una fuente autorizada o confirmado por el usuario;
- `assumption`: interpretación reversible usada para avanzar;
- `open`: decisión pendiente;
- `superseded`: información reemplazada pero preservada por trazabilidad.

## Evidencia de investigación y datos personales

Entrevistas, notas, grabaciones, encuestas y analítica son evidencia con alcance limitado. Registrar para cada una: quién la produjo, cuándo, tamaño (cuántas personas o registros), método y limitaciones.

- Usar citas textuales con un identificador de participante (P1, P2), no paráfrasis presentadas como cita.
- Excluir de los entregables al cliente nombres, teléfonos, emails, documentos y cualquier dato que identifique a una persona, salvo que sea necesario y esté autorizado. Mantenerlos sólo en las fuentes originales.
- No generalizar a partir de muestras pequeñas; decir cuántas fuentes respaldan cada hallazgo.
- Una simulación o una revisión por IA no es evidencia de usuarios reales.

## Entrada de Figma

Si existe Figma, evaluar su actualidad respecto del código y del prototipo. Puede ser referencia completa, parcial o histórica. No asumir que es la fuente de verdad sólo por existir.

## Separación de información

- documentos para personas → módulo de documentación;
- JSON, fixtures y configuración consumidos por el front → módulo del prototipo;
- resumen operativo y rutas → `.project/project.yaml`.

No copies documentación completa dentro de datos de código ni uses el YAML de estado como segunda documentación narrativa.
