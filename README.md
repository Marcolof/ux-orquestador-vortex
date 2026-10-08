# UX Orquestador · VORTEX

Monorepo del **Project Orchestrator UX**, un plugin para Claude que orquesta trabajos UX en local y prepara entregables que el cliente pueda recorrer y evaluar.

## Contenido

| Carpeta | Qué es |
|---|---|
| [`Orquestador de proyectos UX v1/`](Orquestador%20de%20proyectos%20UX%20v1/README.md) | El plugin: skill, referencias, escenarios, procedimientos de respaldo, plantillas, diseño y evals. |
| [`video-orquestador/`](video-orquestador/modules/documentation/HANDOFF.md) | Hub con el video explicativo del Orquestador (2:00), su guion, historial y roadmap. |

## Uso rápido

- **Instalar el plugin:** generar el ZIP desde `Orquestador de proyectos UX v1/plugins/project-orchestrator-ux/` e importarlo en Claude Desktop (ver el README del plugin).
- **Ver el Hub del video:** desde `video-orquestador/`, ejecutar `node serve.mjs` y abrir http://localhost:4740.
- **Editar el video:** desde `video-orquestador/modules/presentation/`, `npm install` y luego `npm run dev`.

Los ZIP de distribución, las dependencias y los renders no se versionan.
