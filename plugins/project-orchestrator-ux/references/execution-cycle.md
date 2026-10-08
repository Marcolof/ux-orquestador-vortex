# Ciclo de ejecución

El ciclo es una guía adaptable, no un pipeline obligatorio.

## 1. Inspeccionar

- localizar la raíz del proyecto y sus instrucciones;
- leer `.project/project.yaml` si existe;
- detectar archivos del usuario, stack, módulos, Hub, entregables y fuentes nuevas.

Si no existe un proyecto inicializado, aplicar el arranque N1 de `question-hierarchy.md`. No bloquear la acción esperando una respuesta que puede deducirse.

## 2. Clasificar

- escenario principal y secundarios según `ux-scenarios.md`; leer la ficha en `scenarios/`;
- continuidad: si es una continuación, recuperar la base vigente, acuerdos y pendientes;
- modalidad de entrega según `delivery-strategy.md`.

## 3. Comprender el delta

- qué cambió en el pedido o las fuentes;
- qué decisiones anteriores siguen vigentes y cuáles quedan reemplazadas;
- qué artefactos dependientes podrían quedar desactualizados;
- qué contradicciones aparecen.

Registrar confirmaciones, hipótesis y preguntas abiertas sin inflar `project.yaml` con detalle que pertenece a otros artefactos.

## 4. Recomendar

Elegir la siguiente acción por valor, urgencia, dependencia y riesgo. Explicar brevemente por qué ahora y qué se difiere.

## 5. Resolver decisiones humanas

Preguntar según `question-hierarchy.md`: sólo lo que cambia materialmente el resultado, el alcance o la seguridad. Avanzar con lo que no depende de la respuesta.

## 6. Resolver la capacidad

Convertir la acción en capacidades y resolver cada proveedor con `capability-resolution.md`. Sin candidatas, usar el respaldo y avisar; con varias, preguntar.

## 7. Ejecutar y validar

Crear o actualizar el artefacto en `modules/<módulo>/`. Validar con la tabla de `artifact-model.md`, en proporción al riesgo:

- documentos: contenido, trazabilidad, formato, ausencia de datos personales;
- front: recorrido principal, estados, responsive relevante, aislamiento de estilos;
- con Hub: navegación Hub → módulo → hijo → Hub y recarga directa de deep links;
- prototipo de handoff: Prototype Extraction Contract.

No afirmar una verificación que no se ejecutó.

## 8. Sincronizar el proyecto

- actualizar `.project/project.yaml`;
- si hay Hub, actualizarlo sólo con módulos reales;
- actualizar procedencia y `CHANGES.md` de copias externas;
- marcar dependientes como `freshness: stale` y señalizarlo en el propio artefacto (ver `artifact-model.md`);
- git, push o publicación sólo según `external-policy.md`.

## 9. Comunicar

Resumen corto: cambios, fuentes, proveedor usado, decisiones, incertidumbres, artefactos desactualizados y siguiente recomendación. Al cerrar un hito, aplicar N5 de `question-hierarchy.md`. Si no hubo cambios porque faltaba una decisión, dejar preparado el punto de reanudación.
