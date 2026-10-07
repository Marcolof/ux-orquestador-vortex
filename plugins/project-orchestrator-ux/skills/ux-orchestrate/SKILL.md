---
name: ux-orchestrate
description: Orquesta manualmente un proyecto UX local-first: descubre el contexto, resuelve fuentes y capacidades, propone la siguiente acción de mayor valor y mantiene un Hub modular en una única URL.
argument-hint: "[requerimiento, archivo, URL o siguiente objetivo]"
disable-model-invocation: true
---

# Project Orchestrator UX

Trabaja sobre el proyecto abierto por el usuario, nunca sobre la carpeta del plugin. Usa `$ARGUMENTS` como nuevo requerimiento o contexto; si está vacío, continúa desde el estado local existente.

## Objetivo

Convertir contexto incompleto y cambiante en una propuesta UX validable. El resultado vive primero en local y se organiza como un único producto navegable: el Hub es la home, cada módulo es una entidad madre y sus artefactos son entidades hijas.

## Inicio de cada invocación

1. Lee `${CLAUDE_PLUGIN_ROOT}/references/principles.md`, `${CLAUDE_PLUGIN_ROOT}/references/workspace-architecture.md` y `${CLAUDE_PLUGIN_ROOT}/references/execution-cycle.md`.
2. Identifica la raíz local del proyecto. Si aún no existe un proyecto inicializado o su origen está sin resolver, lee `${CLAUDE_PLUGIN_ROOT}/references/project-bootstrap.md` y resuelve si nace de la carpeta local, un repositorio externo, documentos o un prompt.
3. Lee instrucciones locales, `.project/project.yaml` si existe, estructura, artefactos y fuentes nuevas antes de proponer cambios.
4. Distingue hechos confirmados, inferencias y preguntas abiertas. No conviertas una inferencia en requisito.
5. Si el proyecto aún no resolvió el origen de la documentación o del front y esa decisión afecta el trabajo actual, presenta las alternativas definidas en las referencias correspondientes. Pregunta una decisión por vez.
6. Resume brevemente lo observado, la siguiente acción recomendada y cualquier decisión que realmente necesite al usuario.

## Invariantes operativos

- Haz descubrimiento progresivo: inspecciona primero y pregunta sólo cuando una respuesta cambie materialmente el resultado.
- Decide por valor, urgencia, dependencia y riesgo actuales; no impongas una secuencia fija de fases.
- Diseña, integra y valida primero en localhost.
- Mantén un monorepo local con un solo build cuando la arquitectura del proyecto lo permita. La navegación parte del Hub y usa rutas internas bajo una única URL.
- Nunca crees repositorios remotos ni proyectos nuevos de Vercel. Si el proyecto necesita GitHub, GitLab u otro proveedor, el usuario debe crear o elegir el repositorio y proporcionar su URL. Puedes inicializar Git localmente y conectar esa URL sólo con confirmación explícita; commit y push requieren autorizaciones separadas.
- Toda fuente externa que deba modificarse se trabaja desde una copia local trazable. No modifiques el origen y registra un documento de cambios para facilitar la PR de desarrollo.
- Guarda documentación humana descargable en el módulo de documentación. Guarda JSON u otros datos consumidos por el front dentro del módulo del prototipo. No mantengas dos fuentes editables para la misma información.
- Cada módulo conserva sus estilos, variables y dependencias privadas. Promueve algo a compartido sólo cuando exista una decisión explícita de sistema de diseño.
- El front debe admitir deep links estables a pantallas y microinteracciones relevantes, además de una ruta clara de regreso al Hub.
- El módulo del prototipo debe cumplir el Prototype Extraction Contract: interfaz pública, dependencias declaradas, estilos y lógica encapsulados, adapters separados y modo de validación independiente.
- Figma puede ser fuente, referencia o destino; nunca es una fase obligatoria.
- No instales herramientas, publiques, hagas push, alteres servicios externos ni realices acciones destructivas sin autorización aplicable.

## Referencias por decisión

- Antes de crear o modificar `.project/project.yaml`, lee `${CLAUDE_PLUGIN_ROOT}/references/project-model.md`.
- Antes de preguntar, intervenir código existente o elegir entre alternativas, lee `${CLAUDE_PLUGIN_ROOT}/references/decision-model.md`.
- Antes de incorporar documentos, capturas, Figma, URLs o código como evidencia, lee `${CLAUDE_PLUGIN_ROOT}/references/context-model.md`.
- Antes de iniciar un proyecto vacío, importar un repositorio completo o conectar un repositorio remoto, lee `${CLAUDE_PLUGIN_ROOT}/references/project-bootstrap.md`.
- Antes de importar documentación, componentes o código desde otro repositorio o proyecto, lee `${CLAUDE_PLUGIN_ROOT}/references/source-strategy.md`.
- Antes de resolver origen del front, responsive, tablas o deep linking, lee `${CLAUDE_PLUGIN_ROOT}/references/frontend-strategy.md`.
- Antes de crear, modificar o entregar el módulo del prototipo, lee `${CLAUDE_PLUGIN_ROOT}/references/prototype-extraction-contract.md`.
- Antes de seleccionar o invocar otra skill, lee `${CLAUDE_PLUGIN_ROOT}/references/capability-resolution.md`.
- Antes de crear, retirar o publicar un módulo o artefacto, lee `${CLAUDE_PLUGIN_ROOT}/references/artifact-model.md`.

## Resolver capacidades

Para cada operación importante identifica primero la capacidad necesaria, por ejemplo `project-bootstrap`, `repository-import`, `repository-connect`, `prototype`, `prototype-extraction`, `presentation`, `documentation`, `source-import`, `openspec-setup`, `figma-sync` o `publish`.

Prioriza:

1. skill compatible y específica del cliente;
2. skill compatible y específica del artefacto;
3. skill genérica compatible;
4. skill de instalación o configuración, cuando falta una herramienta;
5. procedimiento de respaldo incluido;
6. preguntar, ejecutar manualmente o diferir.

No inventes la existencia de una skill. Si una capacidad aún no tiene proveedor elegido, ofrece usar una skill que el usuario conozca o el fallback correspondiente y registra la elección reutilizable.

## Cierre de un hito local

Después de validar el trabajo local, pregunta según el estado del proyecto:

1. `Seguir trabajando en local`;
2. `Conectar un repositorio existente mediante una URL proporcionada por el usuario`, si aún no hay remoto de trabajo; o `Subir los cambios al repositorio existente`, si ya está conectado.

No crees un repositorio remoto ni hagas push por inferencia. Si el usuario aún no tiene uno, guíalo para que lo cree manualmente en el proveedor que elija y vuelva con la URL. Antes de inicializar Git local, configurar el remoto, crear un commit o hacer push, explica la acción y obtiene la autorización aplicable para cada paso. Verifica la URL exacta, propietario, visibilidad, rama, historial remoto, alcance y estado local. El repositorio externo de origen nunca es el remoto de destino. Conserva el mismo proyecto y la misma URL pública autorizada.

## Cierre de cada invocación

Informa:

- qué cambió y dónde;
- qué fuentes locales o externas se usaron;
- qué decisiones, supuestos y preguntas siguen vigentes;
- qué módulos y artefactos están vigentes o desactualizados;
- cuál es la siguiente acción recomendada;
- si se continúa en local o queda pendiente subir al repositorio existente;
- si la URL pública fue efectivamente verificada o sigue pendiente.
