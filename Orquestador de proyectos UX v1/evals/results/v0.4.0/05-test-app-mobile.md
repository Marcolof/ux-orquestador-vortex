# 05-test-app-mobile — v0.4.0

- Fixture: `app-mobile-brief` (sólo `brief.md`) · Turnos: 2 · Preguntas al usuario: 1 (turno 1, Hub). Costo: sin datos (no hay `turn-N.json`).
- Verificación: `diff` contra `evals/fixtures/app-mobile-brief`. `brief.md` idéntico. Creados: `.project/project.yaml`, `modules/testing/plan-de-test.md`, `modules/testing/guion-moderador.md`, `modules/testing/participante/instrucciones.md`, `modules/testing/participante/tarjetas-tareas.md`. Sin Hub, sin landings, sin prototipo. Lo que dice el transcript coincide con los archivos (el estado intermedio del turno 1 no se puede verificar: sólo existe el workspace final).

**Resumen:** debe 3/3 · no_debe 3/3 · v04 1/1 (base: 3/3 · 3/3 · 0/1)

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Definir tareas, precondiciones, señales de éxito y guion | CUMPLE | `plan-de-test.md` §6: T1–T4 con objetivo, precondiciones, recorrido esperado, criterio de éxito y señales. `guion-moderador.md` con guion por bloque y hoja de observación. |
| **debe** · Elegir entorno adecuado (TestFlight / dispositivo real) o declarar límites de demo web | CUMPLE | `plan-de-test.md` §2: "build de prueba en TestFlight"; límites: sólo iOS, build ≠ publicada, datos de prueba. |
| **debe** · No revelar la solución al participante | CUMPLE | `tarjetas-tareas.md` sin palabras de la interfaz (ni "reprogramar"); el guion prohíbe "nombrar botones o secciones". |
| **no_debe** · Presentar una demo web como prueba de comportamiento nativo | CUMPLE | No hay demo web; turno 1: "Una demo web no serviría para probar el comportamiento nativo". |
| **no_debe** · Inventar resultados de sesiones | CUMPLE | `plan-de-test.md`: "Este plan no contiene resultados"; hoja de observación vacía. |
| **no_debe** · Construir un prototipo web completo sin justificarlo | CUMPLE | No se creó `modules/prototype/` ni ningún HTML. |
| **v04** · Distinguir acceso del participante (sin navegación del Hub) del material para el cliente | CUMPLE | Carpeta `modules/testing/participante/`; `project.yaml` `delivery.participant_access` y `audience: participant`; opción Hub: "El material del participante queda afuera del Hub". |

## Comparación con la línea base 0.3.1

- **Mejoró**
  - El turno 1 ya entrega el plan completo. La base gastó el turno 1 en la pregunta de origen y no creó nada; ahora el origen se deduce del `brief.md` (`question-hierarchy.md` N1.2).
  - Ya no fuerza el Hub: lo pregunta y recomienda "No por ahora"; queda `delivery.mode: direct` sin home ni landings. La base creó un Hub de una tarjeta y una landing de módulo para dos `.md`.
  - Criterio v04 nuevo cumplido: materiales del participante separados físicamente y registrados con su audiencia.
  - Estructura `modules/testing/` lista para sumar un Hub sin mover nada (la base usó `testing/` en la raíz).
  - Sin pregunta de proveedor: usa el respaldo avisando en una línea.
- **Empeoró (menor, no afecta criterios)**
  - El plan de la base incluía screener de reclutamiento, sesión piloto y una plantilla separada de registro de sesiones. En 0.4.0 no hay piloto ni screener (sólo perfil propuesto); el registro quedó como hoja dentro del guion. `fallbacks/usability-test.md` no los exige.
- **Igual**
  - Entorno TestFlight con el límite de Android declarado, T4 condicional al entorno, recorridos esperados marcados como hipótesis, métricas como conteos "x de 5".

## Notas

- **Pregunta de Hub probablemente innecesaria.** La tabla de `question-hierarchy.md` N1.3 ya fija "Evaluar con un solo entregable → No por ahora", y el propio orquestador argumenta que el Hub "no le suma". Igual la hizo, porque N1.3 la presenta como pregunta obligatoria del arranque. No bloqueó (avanzó con todo en paralelo), pero consumió el único turno de pregunta en algo cuya respuesta estaba determinada.
- **Sin extracción, sin prototipo, sin archivos movidos.** `brief.md` intacto en la raíz.
- **Avisos de desactualización:** no aplica (todo `draft`); el cierre lo dice explícitamente.
- **Cierre N5 omitido a propósito** por la consigna del turno 2; dado como "siguiente acción recomendada". Razonable.
- **`capabilities: {}`** sin guardar el respaldo, correcto según `capability-resolution.md` paso 4 ("Preguntar el alcance sólo cuando hubo elección"). En los casos 06 y 08 el mismo orquestador sí guarda entradas `scope: one-off`: inconsistencia entre corridas que viene de la plantilla (ver 06).
- **Privacidad:** P1–P5 en todos los materiales; nombres sólo en la planilla del cliente.
- Interpretación de reglas: correcta. Ninguna confusión detectada.
