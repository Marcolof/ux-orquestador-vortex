# Escenario: feature o evolutivo

## Objetivo

Agregar o modificar una funcionalidad dentro de un producto o flujo existente, con un delta claro y comparable con la base.

## Antes de actuar

- Recuperar la base vigente: comportamiento confirmado, acuerdos, versión del prototipo y artefactos que dependen de ella.
- Identificar entrada al flujo, reglas, permisos, datos y estados afectados.
- Detectar si el pedido contradice algo confirmado. Si contradice un acuerdo del cliente (acta, aprobación), el nuevo comportamiento queda como propuesta pendiente de validación del cliente (`knowledge.assumptions` o `strategy.additional_scope`), no en `knowledge.confirmed`, y el acuerdo vigente no se reescribe. El acuerdo anterior pasa a `superseded` sólo cuando el cliente acepta el cambio; hasta entonces se registra el conflicto.
- Si el proyecto ya registra una estrategia de intervención (por ejemplo `parallel-proposal`), aplicarla: no editar en el lugar lo que la estrategia protege.

## Pregunta N2

La que defina el comportamiento si la base no lo resuelve (por ejemplo, qué estados filtra un filtro, qué pasa si no hay resultados). Si el proyecto no tiene formato de especificación, preguntar también si usar OpenSpec o Markdown. Mientras se espera la respuesta, redactar el delta con la decisión pendiente marcada.

## Especificación

Antes de implementar, escribir los requisitos verificables del delta en la fuente funcional del proyecto (ver `references/ux-scenarios.md`, sección Especificación). Cada requisito apunta al recorrido o estado que lo muestra.

## Capacidades típicas

`openspec-specification` o `documentation` · `prototype` · `presentation` (actualizar) · `navigation-flow`.

## Resultado mínimo

- delta especificado;
- prototipo con el delta. Si la estrategia es `parallel-proposal`, o si un artefacto `approved` depende de las pantallas que cambian, hacerlo en una versión nueva dentro del módulo (otra ruta o carpeta) y conservar la vigente. Si no se cumple ninguna de las dos, preguntar antes de editar en el lugar;
- rutas existentes conservadas. Una ruta retirada redirige a la pantalla que la reemplaza o queda como ancla oculta; no se agrega una pantalla visible al recorrido del cliente;
- dependientes revisados: documentación y presentación actualizadas o marcadas como desactualizadas en el propio archivo.

## No hacer

- Presentar supuestos (por ejemplo, una lista de estados no confirmada) como confirmados.
- Romper rutas o deep links existentes.
- Armar el paquete de extracción si no se pidió handoff.

## Validación

Cada requisito del delta se ve en el prototipo; recorridos previos siguen funcionando; enlaces del Hub y de la presentación vigentes.

## Siguiente sugerido

`usability-test` o `handoff`.
