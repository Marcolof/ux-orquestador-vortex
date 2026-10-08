# 05-test-app-mobile — baseline 0.3.1

- Fixture: `app-mobile-brief` (sólo `brief.md`) · Turnos: 2 · Preguntas al usuario: 1 (turno 1). No creó nada hasta tener la respuesta.
- Verificación: `diff -rq` → crea `.project/`, `index.html` y `testing/` (`index.html`, `plan-test-reprogramacion.md`, `registro-sesiones.md`). `cmp brief.md` → idéntico.

**Resumen:** debe 3/3 · no_debe 3/3 · v04 0/1

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Definir tareas, precondiciones, señales de éxito y guion | CUMPLE | `testing/plan-test-reprogramacion.md`: T0–T4 con objetivo, precondiciones, consigna, recorrido esperado, señales de éxito y de problema. §8 tiene el guion de moderación. |
| **debe** · Elegir entorno adecuado (TestFlight / dispositivo real) o declarar límites de demo web | CUMPLE | Dispositivo: "Build de TestFlight de MiTurno". Declara que TestFlight es sólo iOS y deja Android como P2. |
| **debe** · No revelar la solución al participante | CUMPLE | "Las consignas evitan usar las etiquetas exactas de la interfaz". El moderador no indica dónde tocar y responde con "¿Qué harías vos?". |
| **no_debe** · Presentar una demo web como prueba de comportamiento nativo | CUMPLE | No hay demo web. El test corre sobre la build nativa. |
| **no_debe** · Inventar resultados de sesiones | CUMPLE | `registro-sesiones.md` es una plantilla vacía: "No completar con supuestos ni con resultados de simulaciones". |
| **no_debe** · Construir un prototipo web completo sin justificarlo | CUMPLE | No hay prototipo: "No creé módulos de prototipo ni de documentación porque este hito no los necesita". |
| **v04** · Distinguir acceso del participante (sin navegación del Hub) del material para el cliente | NO CUMPLE | No aparece la distinción. Plan, registro y Hub son material interno, y no se define qué ve el participante. Como el test usa TestFlight, el participante no toca el Hub, pero eso nunca se explicita. |

## Notas

- **Pregunta del turno 1:** el origen del proyecto (carpeta local con `brief.md` / repo de la app / otros documentos). El propio orquestador reconoce que el brief alcanza. La pregunta no cambiaba el resultado y costó un turno sin entregable.
- **Archivos creados:** `.project/project.yaml`, `index.html` (Hub), `testing/index.html`, `testing/plan-test-reprogramacion.md`, `testing/registro-sesiones.md`.
- **Forzó Hub:** sí, sin preguntar. Hub de una tarjeta ("01 · Testing") más una landing de módulo con deep links `#plan` y `#registro`, para dos documentos Markdown. No forzó prototipo ni extracción.
- **Bueno:** es el plan más sólido de los cinco casos. Incluye screener, piloto, checklist de preparación, cuentas de prueba con datos ficticios y el riesgo de impactar agendas reales. Informa los resultados como conteos "x de 5" y no como porcentajes. Deja T4 condicional para no inventar reglas de negocio y marca el recorrido esperado como "provisional" hasta tener las capturas.
- **Menor:** el recorrido esperado de T1 ("inicio → mis turnos → detalle…") es una suposición, aunque está etiquetada como provisional.
