# Estrategia de front, responsive y deep linking

Aplica cuando el escenario construye o modifica pantallas. Una auditoría, investigación o plan de test no necesita resolver el origen del front.

## Resolver el origen del front

Antes de crear o intervenir pantallas, componentes, primitives, tokens o estilos, inspecciona el proyecto. Si el origen no está resuelto, presenta estas alternativas:

1. **Repositorio externo**: guía al usuario para obtener la URL y la referencia; accede en modo lectura y crea una copia local dentro del módulo del prototipo.
2. **Proyecto local existente**: identifica la ruta y copia localmente sólo el alcance necesario, sin modificar el proyecto de origen.
3. **Comenzar desde cero**:
   - desde capturas;
   - desde un prompt;
   - desde prompt más capturas;
   - otra fuente indicada por el usuario.

Registra la elección en `project.yaml`. Si el contexto ya confirma la respuesta, verifica la interpretación sin repetir un cuestionario.

Si el proyecto completo nació de un repositorio externo, usa la clasificación de `project-bootstrap.md`: el front web o mobile se incorpora al módulo del prototipo; la documentación se separa sin duplicarla.

## Fidelidad y trazabilidad

Cuando se importa un front existente:

- preserva primero la versión fiel al origen;
- separa las mejoras propuestas de la copia base;
- registra en `CHANGES.md` cada desviación relevante para facilitar una PR;
- no copies secretos, credenciales, artefactos de build ni dependencias innecesarias;
- conserva evidencia de la versión de origen.

Los datos JSON, fixtures y configuración consumidos por las pantallas pertenecen al módulo del prototipo. La explicación funcional destinada a personas pertenece al módulo de documentación.

## Aislamiento de estilos

Los estilos de presentación, prototipo, documentación y demás módulos no deben contaminarse entre sí. Mantén hojas, variables, assets y dependencias dentro del módulo. Promueve elementos a un sistema compartido sólo si varios módulos deben reutilizarlos y el usuario acepta esa fuente común.

## Deep linking

El front debe permitir enlazar directamente una pantalla o microinteracción relevante desde una presentación, revisión o documento.

Cada deep link debe:

- usar una ruta, query o hash estable bajo la URL única del proyecto;
- reconstruir el estado necesario sin depender de navegación previa;
- funcionar al recargar directamente la URL;
- ofrecer regreso al módulo y al Hub, si existe;
- evitar estados efímeros imposibles de compartir.

Para estados complejos, define datos simulados o parámetros deterministas dentro del prototipo y documenta su propósito.

## Responsive desde wireframe

En proyectos web, propone y valida comportamiento responsive desde la etapa de wireframe. No conviertas estas heurísticas en reglas absolutas:

- un sidebar suele colapsar a un menú tipo hamburguesa en anchos reducidos;
- una barra de navegación debe priorizar acciones y mover opciones secundarias cuando no caben;
- perfil, usuario o rol suelen poder trasladarse al menú colapsado, salvo que la propuesta requiera acceso persistente;
- contenido, controles y navegación deben conservar jerarquía, legibilidad y acceso por teclado.

### Tablas anchas

Cuando una tabla tiene demasiadas columnas, no elijas silenciosamente. Muestra el caso observado, recomienda una opción y pregunta al usuario entre:

1. convertir cada fila en una card responsive;
2. mantener la tabla con scroll horizontal;
3. usar un contenedor con scroll controlado horizontal y/o vertical cuando el volumen lo justifique.

Valida encabezados, asociación de datos, acciones por fila, densidad y acceso táctil antes de cerrar la decisión.

## Validación mínima

- recorrido principal en desktop y viewport reducido;
- con Hub: navegación Hub → módulo → hijo → Hub;
- recarga directa de deep links;
- ausencia de enlaces públicos hacia localhost;
- aislamiento visual entre módulos;
- fidelidad o cambios respecto de la fuente registrados.

Sólo con `prototype.purpose: handoff`, valida además el módulo contra el contrato completo de `prototype-extraction-contract.md`.
