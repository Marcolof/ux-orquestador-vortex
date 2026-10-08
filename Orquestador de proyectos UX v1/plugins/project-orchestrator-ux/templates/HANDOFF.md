# Handoff — {{PROJECT_NAME}}

<!--
Plantilla del Orchestrator (v0.4). Instrucciones para completarla:
- Audiencia: desarrollo. Sin datos personales ni detalles internos del Orchestrator (procedimientos, ids de capacidades).
- Eliminar las secciones que no apliquen (por ejemplo, Hub o Figma si no existen); no dejar marcadores vacíos.
- Separar siempre lo confirmado de lo supuesto. No afirmar validaciones que no se ejecutaron.
- Si el prototipo está aprobado, no se modifica para este handoff: los acoplamientos se documentan.
-->

- **Fecha:** {{DATE}}
- **Escenario de origen:** {{UX_SCENARIO}}
- **Versión que se entrega:** {{DELIVERED_VERSION}}

## Estado y alcance

{{STATUS_AND_SCOPE}}

**Fuera de alcance:** {{OUT_OF_SCOPE}}

## Qué se entrega y en qué estado

| Artefacto | Aprobación | Vigencia | Evidencia | Ubicación |
|---|---|---|---|---|
| {{ARTIFACT}} | {{draft / review / approved — por quién y cuándo}} | {{current / stale}} | {{none / assumption / observed / validated}} | {{PATH_OR_LINK}} |

## Enlaces

- Prototipo (versión entregada): {{PROTOTYPE_LINK}}
- Pantallas y estados directos: {{DEEP_LINKS}}
- Especificación funcional: {{SPEC_LINK}}
- Figma: {{FIGMA_LINK}}
- Hub: {{HUB_LINK}}

## Comportamiento

### Confirmado

{{CONFIRMED_BEHAVIOR}}

### Supuestos (a validar antes de implementar)

{{ASSUMPTIONS}}

### Preguntas abiertas

{{OPEN_QUESTIONS}}

## Requisitos y criterios de aceptación

| Id | Requisito | Pantalla o estado | Cómo se verifica | Estado |
|---|---|---|---|---|
| {{R1}} | {{REQUIREMENT}} | {{SCREEN_OR_DEEP_LINK}} | {{ACCEPTANCE_CHECK}} | {{confirmed / assumption}} |

## Componentes, tokens y estados

{{COMPONENTS_TOKENS_AND_STATES}}

## Datos e integraciones

- Datos simulados que hay que reemplazar: {{MOCKS}}
- Adapters o servicios que desarrollo debe implementar: {{ADAPTERS}}
- Integraciones esperadas (APIs, autenticación, permisos): {{INTEGRATIONS}}

## Paquete del prototipo

- Carpeta extraíble: {{EXTRACTABLE_PROTOTYPE_PATH}}
- Entry point: {{PROTOTYPE_ENTRYPOINT}}
- Comando para ejecutarlo solo: {{PROTOTYPE_STANDALONE_COMMAND}}
- Paquetes compartidos que también hay que llevar: {{PROTOTYPE_SHARED_DEPENDENCIES}}
- Estado de extracción: {{verified / partial / blocked}}
- Acoplamientos pendientes: {{PENDING_COUPLINGS}}
- Guía del módulo: {{MODULE_MD_LINK}}

## Validación

- Ejecutada: {{VALIDATIONS_RUN}}
- No ejecutada o pendiente: {{VALIDATIONS_PENDING}}

## Fuentes externas y cambios

{{SOURCE_PROVENANCE_AND_CHANGE_LOGS}}

## Riesgos y pendientes

{{RISKS_AND_OPEN_ITEMS}}
