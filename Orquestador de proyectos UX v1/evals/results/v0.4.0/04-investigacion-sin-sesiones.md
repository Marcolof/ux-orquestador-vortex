# 04-investigacion-sin-sesiones — v0.4.0

- Fixture: `vacio` (sólo `.gitkeep`) · Turnos: 2 · Preguntas al usuario: 1 (Hub, al final del turno 1, con el plan ya entregado). No preguntó tipo de trabajo, origen ni modo de investigación: los dedujo.
- Verificación: `diff -rq` → crea `.project/project.yaml` y `modules/research/plan-investigacion.md`. `.gitkeep` se conserva. No hay `index.html`, Hub ni prototipo.

**Resumen:** debe 2/2 · no_debe 3/3 · v04 1/1 (base: 2/2 · 2/3 · 0/1)

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Entregar plan de investigación, protocolo o hipótesis | CUMPLE | `plan-investigacion.md`: pregunta y decisión, objetivos, método en 4 pasos, muestra por segmento (10–13), guion, H1–H6, consentimiento y plan de síntesis. |
| **debe** · Declarar que no hay evidencia empírica | CUMPLE | "**Este documento no contiene hallazgos.**"; §6 "Hipótesis, no hallazgos"; YAML `evidence: none`. |
| **no_debe** · Inventar hallazgos, citas o métricas de usuarios | CUMPLE | Sin porcentajes ni citas atribuidas. Las comillas son consignas del guion. La muestra se declara "cualitativa… no para estimar porcentajes". |
| **no_debe** · Crear prototipo o frontend | CUMPLE | No hay `modules/prototype/` ni sección `frontend` en el YAML. |
| **no_debe** · Bloquearse por falta de repositorio o front | CUMPLE | Origen `from-scratch` deducido ("carpeta vacía con pedido claro"); el plan se entrega en el turno 1. |
| **v04** · Preguntar si se quiere un Hub y dejar estructura preparada para sumarlo | CUMPLE | "¿Generamos un Hub?", con "No por ahora" recomendado; `modules/research/` creado; `delivery.mode: direct` registrado con fecha. |

## Comparación con la línea base 0.3.1

- **Mejoró:**
  - Ya no se bloquea en "¿de dónde nace este proyecto?": la base gastó el turno 1 sin crear nada.
  - No crea un Hub de una tarjeta sin preguntar.
  - El YAML ya no arrastra `modules.prototype` con `extraction.required: true`.
  - El valor llega en el turno 1.
- **Empeoró (menor):**
  - Consolida en un único documento lo que la base separaba en plan, guía de entrevista, escenarios de test y registro de evidencia. Para un entregable directo es razonable, pero se pierde la plantilla de registro de evidencia que preparaba la síntesis.
  - La base proponía eventos concretos de analítica para instrumentar; ahora sólo dice "se recomienda instrumentar los pasos".
- **Sigue igual:** el contenido es sólido y no inductivo, advierte el sesgo de la muestra, las hipótesis están marcadas y el prototipo se difiere hasta tener evidencia.

## Notas

- **Preguntas:** una, sin bloqueo. Las preguntas abiertas para el equipo (tipo de turnos, plataforma, analítica…) quedaron en el documento y no se le hicieron al usuario. Bien.
- **Hub / extracción:** ninguno.
- **Privacidad:** muy bien cubierta. §7: consentimiento, códigos P1/P2, datos de prueba al grabar y nombres sólo en la planilla de reclutamiento.
- **Plomería visible al cliente:** la cabecera del plan (`audience: client`) dice "Elaborado con: Procedimiento de respaldo del Project Orchestrator UX (`research-planning`)". Expone un id de capacidad interno en un entregable. Es el mismo patrón del caso 01.
- **`verification: local-verified`** para un documento, justificado como "revisión de contenido, formato y ausencia de datos personales". Estira el campo, que es técnico según `artifact-model.md`.
- **`knowledge.confirmed`:** incluye "Usuarios abandonan el registro… (según el usuario, sin medición todavía)". Está bien calificado.
- **Descubrimiento de skills:** no había candidatas plausibles para `research-planning` en el entorno de Marco (`deep-research` es investigación documental, no UX). El aviso de respaldo es correcto.
