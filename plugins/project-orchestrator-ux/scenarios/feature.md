# Escenario: feature o evolutivo

## Objetivo

Agregar o modificar una funcionalidad dentro de un producto o flujo existente, con un delta claro y comparable con la base.

## Antes de actuar

- Recuperar la base vigente: comportamiento confirmado, acuerdos, versión del prototipo y artefactos que dependen de ella.
- Identificar entrada al flujo, reglas, permisos, datos y estados afectados.
- Detectar si el pedido contradice algo confirmado. Si lo hace, tratarlo como cambio a un acuerdo y registrar el anterior como `superseded`, no sobrescribirlo.

## Pregunta N2

La que defina el comportamiento si la base no lo resuelve (por ejemplo, qué estados filtra un filtro, qué pasa si no hay resultados). Si el proyecto no tiene formato de especificación, preguntar también si usar OpenSpec o Markdown.

## Especificación

Antes de implementar, escribir los requisitos verificables del delta en la fuente funcional del proyecto (ver `references/ux-scenarios.md`, sección Especificación). Cada requisito apunta al recorrido o estado que lo muestra.

## Capacidades típicas

`openspec-specification` o `documentation` · `prototype` · `presentation` (actualizar) · `navigation-flow`.

## Resultado mínimo

- delta especificado;
- prototipo actualizado con el delta, conservando las rutas existentes;
- dependientes revisados: documentación y presentación actualizadas o marcadas como desactualizadas en el propio archivo.

## No hacer

- Presentar supuestos (por ejemplo, una lista de estados no confirmada) como confirmados.
- Romper rutas o deep links existentes.
- Armar el paquete de extracción si no se pidió handoff.

## Validación

Cada requisito del delta se ve en el prototipo; recorridos previos siguen funcionando; enlaces del Hub y de la presentación vigentes.

## Siguiente sugerido

`usability-test` o `handoff`.
