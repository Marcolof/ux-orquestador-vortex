# {{PROJECT_NAME}}

## Propósito

{{PROJECT_PURPOSE}}

## Cómo trabajar en este proyecto

- Leer `.project/project.yaml` para conocer escenario, entrega y estado actuales.
- Distinguir requisitos confirmados, supuestos y preguntas abiertas.
- Confirmar la estrategia antes de intervenir código existente.
- No mover ni reorganizar archivos originales; lo nuevo va en `modules/`.
- Excluir datos personales de los entregables al cliente.
- Diseñar y validar primero en local.
- Respetar el stack, los tokens y las convenciones documentadas.
- Git y publicación: nunca crear repositorios remotos ni proyectos de despliegue; cada acción (git local, conectar, commit, push, publicar) requiere su propia autorización.

## Trabajo y entrega

- Escenario: {{UX_SCENARIO}}
- Entrega: {{DELIVERY_MODE}}
- Entregable principal: {{PRIMARY_ARTIFACT}}

## Fuentes de verdad

- Estado del proyecto: `.project/project.yaml`
- Comportamiento funcional: {{FUNCTIONAL_SOURCE}}
- Documentación narrativa: {{DOCUMENTATION_SOURCE}}
- Evidencia (auditoría, investigación, testing): {{EVIDENCE_SOURCES}}
- Prototipo: {{PROTOTYPE_SOURCE}}
- Diseño/Figma: {{DESIGN_SOURCE}}

<!-- Incluir sólo si delivery.mode = hub -->
## Hub y módulos

- Hub: {{HUB_ROUTE}}
- Módulos y deep links: {{MODULE_ROUTES}}

<!-- Incluir sólo si prototype.purpose = handoff -->
## Extracción del prototipo

- Entry point: {{PROTOTYPE_ENTRYPOINT}}
- Ejecución independiente: {{PROTOTYPE_STANDALONE_COMMAND}}
- Paquetes compartidos imprescindibles: {{PROTOTYPE_SHARED_DEPENDENCIES}}
- Adapters e integraciones pendientes: {{PROTOTYPE_ADAPTERS}}

## Fuentes externas

- Registros de cambios: {{SOURCE_CHANGE_LOGS}}

## Validación

{{VALIDATION_RULES}}

## Decisiones abiertas

{{OPEN_DECISIONS}}
