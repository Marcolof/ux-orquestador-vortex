# Estrategia de entrega

Se decide después del trabajo UX. Define cómo llega el resultado al cliente, no qué contiene.

## Modalidades

| `delivery.mode` | Cuándo | Acceso principal |
|---|---|---|
| `hub` | varios materiales relacionados, versiones o consultas recurrentes; o la persona lo pidió | Hub: resumen del proyecto, qué revisar primero, decisión esperada y módulos reales |
| `direct` | un entregable único alcanza para la decisión (informe, deck, plan, prototipo) | abrir o descargar el entregable sin una capa adicional |

Si la persona pide un Hub, construirlo aunque sea pequeño. Si no hay preferencia, recomendar según `question-hierarchy.md` (N1, pregunta 3). Un proyecto de una versión anterior sin `delivery.mode` se trata como `hub`, sin reestructurar nada.

Cambiar de `direct` a `hub` más adelante no reescribe los entregables: sólo se agrega la home y las landings de módulos.

## Estructura de carpetas (siempre preparada para Hub)

En proyectos nuevos, crear la estructura mínima que permita sumar el Hub sin mover archivos:

```text
<raíz>/
├── .project/project.yaml
├── modules/
│   └── <módulo>/          ← sólo los módulos que existan: audit, research, prototype, presentation, documentation, testing, design-system…
└── (hub)                  ← index de la raíz o app del build, sólo si delivery.mode = hub
```

- Los entregables viven siempre en `modules/<módulo>/`, aunque no haya Hub.
- Con `direct`, no crear home, landings, navegación de regreso ni build web si el entregable no lo necesita.
- Con `hub`, aplicar `workspace-architecture.md`.
- Si la raíz ya tiene archivos del usuario (un sitio, una app), no moverlos. Crear `modules/` al lado. Si el Hub no puede ocupar la raíz sin desplazar originales, ubicarlo en `hub/` y registrar su ruta.
- Respetar una estructura existente equivalente aunque los nombres difieran.

## Audiencias y accesos

| Audiencia | Necesita | Regla |
|---|---|---|
| Cliente | contexto, comparación, recomendaciones, próximos pasos | entra por el Hub o por el entregable directo |
| Participante de un test | instrucciones y un punto de inicio | acceso propio, sin navegación del Hub ni contenido que revele la solución |
| Desarrollo | código extraíble, requisitos, handoff | ver `scenarios/handoff.md` |

El acceso del participante puede compartir infraestructura con el Hub, pero su enlace abre el prototipo o la tarea directamente.

## Compartir

- Material web: rutas estables y relativas; permitir descarga si el cliente la necesita.
- No convertir todos los formatos a HTML ni copiar herramientas externas. Un enlace a Figma, un video o un PDF son entregables válidos; registrar sus dependencias de acceso.
- Preparar un paquete local de entregables vigentes cuando la persona comparte por carpeta, Drive o ZIP.
- No agregar circuitos de feedback o aprobación si no se pidieron.

## Validación por modalidad

- `direct`: el entregable abre, se lee bien y sus enlaces o anexos existen.
- `hub`: acceso principal claro, destinos reales, enlaces directos, teclado, legibilidad, versión vigente identificable, regreso desde cada módulo (ver `workspace-architecture.md`).
