# Fallback: handoff

Crear o actualizar el handoff cuando la propuesta tenga suficiente estabilidad o desarrollo necesite avanzar.

Incluir:

- alcance y, por artefacto, aprobación, vigencia y evidencia por separado (ver `references/artifact-model.md`);
- enlaces al prototipo, al Hub si existe y a las fuentes relevantes;
- flujos, roles y comportamientos confirmados, separados de supuestos y preguntas abiertas;
- requisitos con su criterio de aceptación y la pantalla o estado que los muestra;
- componentes, tokens y estados interactivos;
- datos simulados y dependencias reales esperadas;
- decisiones abiertas, riesgos y fuera de alcance;
- relación entre implementación, documentación, OpenSpec y Figma;
- procedencia de copias externas y enlace a sus registros `CHANGES.md`;
- rutas profundas necesarias para revisar pantallas o microinteracciones;
- carpeta extraíble del prototipo, entrypoint, paquetes compartidos, mocks y adapters pendientes;
- validaciones ejecutadas y pendientes, sin afirmar las que no se corrieron.

Partir de `${CLAUDE_PLUGIN_ROOT}/templates/HANDOFF.md` si no existe una estructura del proyecto y eliminar las secciones que no apliquen. Mantenerlo conciso y trazable; no copiar toda la documentación funcional. Sin datos personales ni detalles internos del Orchestrator. Si el prototipo está aprobado, no modificarlo para el handoff (ver `scenarios/handoff.md`).
