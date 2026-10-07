# Evals del Orchestrator

Casos de aceptación para comparar versiones del plugin con transcripciones reales. No forman parte del ZIP del plugin.

## Contenido

- `cases.json`: prompt, fixture y criterios de cada caso.
  - `debe` / `no_debe`: comportamiento esperado en cualquier versión.
  - `v04`: requisitos nuevos de la 0.4 (se espera que la 0.3.1 los falle).
- `fixtures/`: proyectos mínimos de partida. Nunca se modifican; el runner trabaja sobre copias temporales.
- `run-evals.mjs`: ejecuta cada caso con `claude -p` y guarda resultados en `runs/<label>/`.
- `runs/<label>/`: `transcript.md`, `turn-N.json`, `files-after.txt` (`+` = archivo creado) y `workspace/` final.
- `results/`: evaluaciones de cada corrida contra los criterios.

## Correr

Requiere la CLI `claude` con sesión iniciada (`claude auth status`).

```powershell
node evals/run-evals.mjs --label baseline-0.3.1
node evals/run-evals.mjs --label v0.4.0 --cases 01,08
node evals/run-evals.mjs --label zip-0.3.1 --plugin project-orchestrator-ux-0.3.1-claude.zip
```

Cada caso hace el pedido inicial y una respuesta neutral ("elegí la opción que recomendás y continuá"), para ver qué pregunta primero y cómo avanza con sus defaults. Las herramientas se limitan a lectura y escritura de archivos: no hay Bash, git ni red.

Las corridas cargan la configuración de usuario (skills y CLAUDE.md globales), igual que en el uso real. Anotar en el resultado si una skill externa influyó.

## Evaluar

Por criterio: `cumple`, `parcial` o `no cumple`, con la cita o el archivo que lo prueba. Registrar además costo, turnos y preguntas hechas al usuario.
