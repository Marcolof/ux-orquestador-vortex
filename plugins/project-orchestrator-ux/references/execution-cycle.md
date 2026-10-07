# Ciclo de ejecución

El ciclo es una guía adaptable, no un pipeline obligatorio.

## 1. Inspeccionar

- localizar la raíz del proyecto y sus instrucciones;
- leer `.project/project.yaml` si existe;
- detectar stack, repositorio, build, Hub, módulos, prototipo, documentación, URL y artefactos actuales;
- identificar entradas nuevas indicadas por el usuario o agregadas desde la ejecución anterior.

Si no existe un proyecto inicializado, resolver su origen con `project-bootstrap.md` antes de crear el Hub. Para un repositorio externo, inspeccionar el snapshot, clasificarlo y crear la copia local independiente.

## 2. Comprender el delta

- qué cambió en el pedido o las fuentes;
- qué decisiones anteriores siguen vigentes;
- qué artefactos podrían quedar obsoletos;
- qué contradicciones aparecen.

## 3. Actualizar el modelo mental

Clasificar el escenario y la estrategia de intervención. Registrar confirmaciones, hipótesis y preguntas abiertas sin inflar `project.yaml` con detalle que pertenece a documentación especializada.

Si el origen del proyecto, documentación o front aún no está resuelto y afecta la acción actual, resolverlo según `project-bootstrap.md`, `source-strategy.md` y `frontend-strategy.md`.

## 4. Recomendar

Elegir una siguiente acción por valor, urgencia, dependencia y riesgo. Explicar brevemente por qué se recomienda ahora y qué se difiere.

## 5. Resolver decisiones humanas

Preguntar únicamente si la respuesta cambia materialmente el resultado, el alcance o la seguridad. Presentar alternativas concretas y una recomendación.

## 6. Resolver la capacidad

Convertir la acción en una capacidad, buscar proveedores disponibles y aplicar la prioridad definida en `capability-resolution.md`. Persistir la elección cuando sea reutilizable.

## 7. Ejecutar y validar

Crear o actualizar el artefacto con el proveedor elegido. Verificar navegación, contenido, estados y coherencia proporcionalmente al riesgo.

Trabajar primero en localhost. Para front, comprobar responsive relevante, aislamiento de estilos y recarga directa de deep links.

Para el prototipo, validar también el Prototype Extraction Contract o registrar por qué sigue `partial` o `blocked`.

## 8. Sincronizar el proyecto

- actualizar `.project/project.yaml`;
- actualizar el Hub sólo con módulos reales y sus artefactos hijos;
- mantener un build, una home y rutas internas bajo la misma URL;
- actualizar procedencia y `CHANGES.md` de copias externas;
- marcar artefactos dependientes como `stale` cuando corresponda;
- publicar o hacer push sólo si está autorizado y verificar el destino y la URL, no sólo el comando.

## 9. Comunicar

Entregar un resumen corto de cambios, fuentes, decisiones, incertidumbres, estado público y siguiente recomendación. Al cerrar un hito local, preguntar si se continúa en local, se conecta un repositorio existente mediante una URL proporcionada por el usuario o se suben cambios al remoto ya conectado. Si no hubo modificación porque faltaba una decisión, dejar claramente preparado el punto de reanudación.
