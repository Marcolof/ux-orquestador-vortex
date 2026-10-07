# {{PROJECT_NAME}}

## Propósito

{{PROJECT_PURPOSE}}

## Cómo trabajar en este proyecto

- Leer `.project/project.yaml` para conocer estado y estrategia actuales.
- Confirmar el alcance antes de intervenir código existente cuando la estrategia no esté resuelta.
- Distinguir requisitos confirmados, supuestos y preguntas abiertas.
- Mantener el Hub como home y los módulos alineados con sus artefactos hijos reales.
- Diseñar y validar primero en localhost.
- Mantener un solo build y rutas internas bajo la URL del proyecto.
- Nunca crear repositorios remotos ni proyectos nuevos de Vercel. El usuario crea o elige el repositorio y proporciona su URL; inicializar Git local, conectar el remoto, crear commits y hacer push requieren autorizaciones separadas.
- Respetar el stack, los tokens y las convenciones documentadas en el proyecto.

## Fuentes de verdad

- Estado del proyecto: `.project/project.yaml`
- Comportamiento funcional: {{FUNCTIONAL_SOURCE}}
- Documentación narrativa: {{DOCUMENTATION_SOURCE}}
- Prototipo: {{PROTOTYPE_SOURCE}}
- Diseño/Figma: {{DESIGN_SOURCE}}

Los documentos para personas viven en el módulo de documentación. Los datos consumidos por el front viven en el módulo del prototipo. Las fuentes externas se trabajan desde copias locales trazables.

## Navegación y módulos

- Hub: {{HUB_ROUTE}}
- Módulos y deep links: {{MODULE_ROUTES}}
- Registros de cambios de fuentes externas: {{SOURCE_CHANGE_LOGS}}

## Extracción del prototipo

- Entry point: {{PROTOTYPE_ENTRYPOINT}}
- Ejecución independiente: {{PROTOTYPE_STANDALONE_COMMAND}}
- Paquetes compartidos imprescindibles: {{PROTOTYPE_SHARED_DEPENDENCIES}}
- Adapters e integraciones pendientes: {{PROTOTYPE_ADAPTERS}}

## Validación y publicación

{{VALIDATION_AND_PUBLISHING_RULES}}

Al cerrar un hito local, preguntar si se continúa en local, se conecta un repositorio existente mediante la URL proporcionada por el usuario o se suben cambios al remoto ya conectado.

## Decisiones abiertas

{{OPEN_DECISIONS}}
