# Video: cómo funciona Project Orchestrator UX 0.4.0

Este archivo es la **fuente única** del video: locución literal, textos en pantalla, mensajes de pie y tiempos. `src/script.ts` y `src/Video.tsx` (en `modules/presentation/`) se actualizan a partir de acá.

## Formato

- 16:9 · 1920×1080 · 30 fps · **2:00** · 8 escenas.
- Composiciones: `Orquestador` (limpia, para locución) y `OrquestadorSubtitulado`.
- Reproductor web con velocidades 0,75× · 1× · 1,5× · 2× (tecla S para alternar).
- **Tiempos:** los de este guion son reales (sobre 2:00). En el código, las escenas están en una línea de tiempo interna de 180 s que se reproduce 1,5 veces más rápido (`TIME_SCALE` en `src/theme.ts`). Para pasar de un tiempo interno a uno real, dividir por 1,5.
- **Ritmo de locución:** entre 2,3 y 2,8 palabras por segundo.
- **Diagrama persistente** en tres zonas: Entrada e información · Modelo trabajando · Proyecto. El modelo queda fijo en el centro de principio a fin.
- **Flechas:** azul = lectura · violeta = decisión · ámbar = ejecución · verde = actualización.
- **Conectores:** aro en el origen, curva suave y punta abierta. Las entradas llegan al modelo en abanico, cada una a su altura del borde izquierdo.
- **Modelo:** centrado en el eje vertical de su zona; sube sólo en las escenas que necesitan espacio debajo (3, 4, 5 y 8).
- **Zonas compactas (estilo sidebar):** cuando su contenido no es relevante, la zona completa se compacta y sus tarjetas quedan con ícono y título, a la misma altura. Entrada: completa en las escenas 1–3 y 8, compacta en 4–7. Proyecto: compacto hasta que el modelo ejecuta (escena 5), completo después.
- **Herramientas:** al aparecer (escena 2) el modelo se corre a la izquierda y la tarjeta se presenta amplia; luego vuelven a su lugar.
- **Actualización del estado (escena 8):** la flecha verde sale de la tarjeta «Cambios · Pendientes · Próximo paso».
- **Cursor del HUB:** llega a cada punto justo en su marca; el clic muestra una onda que nace en ese instante.
- **Pie fijo:** “Ejemplo ilustrativo · v0.4.0”.

## Ejemplo que recorre el video

- **Pedido:** “Mejorá el flujo de creación de reclamos, actualizá su documentación y mostrámelo en el HUB.”
- **Proyecto:** en curso, con un prototipo y una presentación ya aprobados por el cliente.
- **Clasificación:** feature o evolutivo de un flujo existente. El HUB está pedido de forma explícita.
- Sin métricas, resultados ni validaciones inventadas.

## Qué cambia respecto del video 0.3.1

| Escena | 0.3.1 | 0.4.0 |
|---|---|---|
| 2 | Reglas = `SKILL.md` | Reglas que se leen según la situación; las skills son las instaladas por cada persona |
| 3 | Inspeccionar, comprender, reconocer | Suma **clasificar el trabajo** (9 escenarios en 3 grupos) |
| 4 | Consultar si hay una decisión bloqueante | **Jerarquía de preguntas:** deduce primero, pregunta sólo lo que cambia el resultado |
| 5 | Skill compatible o respaldo | **Preferencia guardada → skills instaladas → respaldo**; si hay dos parecidas, pregunta cuál usar |
| 6 | La presentación pasa a “Revisar” | Lo aprobado no se pisa: **versión nueva** del prototipo y presentación con **aviso de desactualizada** |
| 7 | “El HUB es la entrada del proyecto” | El HUB es **opcional**: se arma cuando suma o se pide; un entregable único va directo; el paquete para desarrollo sólo en el handoff |
| 8 | Cambios, pendientes, próximo paso | Suma el **escenario siguiente sugerido** |
| Todas | 3:00 | **2:00**, locución acortada y selector de velocidad |

## Escenas

### 1 · Un pedido inicia el trabajo

- **Tiempo:** 0:00–0:10
- **En pantalla:** Pedido · Modelo · Respuesta. Aparecen los huecos “+ Instrucciones” y “+ Información”.
- **Movimiento:** nada del proyecto todavía; el pedido entra al modelo y sale una respuesta.
- **Locución:** “Un prompt es el pedido que le hacemos a la IA. Para trabajar sobre un proyecto, el modelo además necesita instrucciones e información.”
- **Pie (0:06–0:09.7):** “El pedido inicia el trabajo, pero no contiene todo el proyecto.”

### 2 · Las piezas que orientan al modelo

- **Tiempo:** 0:10–0:23.3
- **En pantalla:**
  - **Reglas:** `SKILL.md · referencias · escenarios` y la nota “se leen según la situación”.
  - **Contexto:** documentos · capturas · código.
  - **Estado:** `.project/project.yaml` · decisiones · avances · pendientes.
  - **Herramientas:** “skills instaladas · Figma · navegador”.
  - Etiqueta: Context Engineering.
- **Movimiento:** cuatro flechas de lectura hacia el modelo; el proyecto aparece como bloques tenues.
- **Locución:** “El orquestador aporta reglas y lee sólo las que necesita. El contexto suma documentos, capturas o código, y el estado registra avances y pendientes. El modelo usa las skills que cada persona tiene instaladas.”
- **Pie (0:20–0:23):** “El orquestador guía cómo trabaja la IA.”

### 3 · Reconoce el proyecto y clasifica el trabajo

- **Tiempo:** 0:23.3–0:40
- **En pantalla:**
  - Botón “Activar el orquestador” (`ux-orchestrate`).
  - Pasos: Inspeccionar · Reconocer el estado · **Clasificar el trabajo**.
  - Chip de clasificación con los tres grupos: Construir · Evaluar · Transferir. Se resalta “Construir → Feature o evolutivo”.
  - Estados del conocimiento:
    - Confirmado: “Flujo actual de reclamos (aprobado)”;
    - Supuesto: “Reglas de negocio”;
    - Pendiente: “Textos de error”.
- **Movimiento:** se iluminan reglas → estado → fuentes; aparece el chip de clasificación. No se genera ninguna solución.
- **Locución:** “Activamos el orquestador con el pedido. Antes de tocar pantallas, consulta reglas, estado y fuentes, reconoce lo que ya está aprobado y clasifica el trabajo: un evolutivo de un flujo existente. Separa lo confirmado, lo supuesto y lo pendiente.”
- **Pie (0:36.7–0:39.7):** “Primero entiende qué trabajo es; después decide cómo hacerlo.”

### 4 · Pregunta sólo lo necesario

- **Tiempo:** 0:40–0:53.3
- **En pantalla:**
  - Título: “¿Qué conviene hacer ahora?”
  - Opciones: Revisar el flujo · **Actualizar el prototipo** (elegida) · Completar información.
  - Escalera de preguntas: Deducir › Arranque › Escenario › Proveedor › Autorización.
  - Rama “Consultar al usuario” con la etiqueta “una pregunta · opciones · una recomendada”.
  - Nota: “HUB pedido: no se pregunta”.
- **Movimiento:** la escalera se ilumina en “Deducir” y, al consultar, en “Escenario”; la rama “Consultar” se abre y se reconecta al recorrido.
- **Locución:** “Después decide la siguiente acción. Pregunta sólo lo que cambia el resultado, una cosa por vez y con una opción recomendada. Lo que puede deducir, no lo pregunta: como pedimos el HUB, no pregunta por la entrega.”
- **Pie (0:49.3–0:53.1):** “Pregunta sólo lo que cambia el resultado.”

### 5 · Encuentra quién hace cada parte

- **Tiempo:** 0:53.3–1:10
- **En pantalla:**
  - Necesidad → Capacidad → Proveedor (“Mejorar el flujo” se transforma en “Prototipo”).
  - Tres orígenes del proveedor, en orden:
    1. Preferencia guardada;
    2. Skills instaladas de la persona;
    3. Procedimiento de respaldo.
  - Rama: “¿Dos skills parecidas? → pregunta cuál usar”.
  - Rama: “¿Ninguna? → usa el respaldo y lo avisa”.
  - Nota inferior: “Cada persona tiene skills distintas.”
- **Movimiento:** se revisa la opción 1, se elige la 2; flecha de ejecución hacia Prototipo, que pasa a “actualizado”; recorrido de comprobación.
- **Locución:** “Identifica la capacidad, por ejemplo actualizar el prototipo, y busca quién la hace: primero una preferencia guardada, después las skills instaladas. Si hay dos parecidas, pregunta cuál usar; si no hay ninguna, usa un respaldo y lo avisa.”
- **Pie (1:05.3–1:09.7):** “Usa lo que cada persona tiene instalado; ante la duda, pregunta.”

### 6 · Actualiza el proyecto sin pisar lo aprobado

- **Tiempo:** 1:10–1:26.7
- **En pantalla:**
  - **Prototipo:** “Propuesta v2 · nueva” y “Aprobada · intacta”.
  - **Documentación:** “requisitos del cambio · actualizado”.
  - **Estado:** `project.yaml` actualizado.
  - **Presentación:** pasa de “Aprobada” a “Desactualizada”, con el aviso “muestra el flujo anterior” dentro de la tarjeta.
- **Movimiento:** la cámara va hacia el proyecto; aparecen la v2 y los estados nuevos; flechas verdes de actualización.
- **Locución:** “El resultado queda en el proyecto. Como el prototipo estaba aprobado, el cambio va en una versión nueva y la aprobada queda intacta. La documentación suma los requisitos, el estado se actualiza y la presentación anterior recibe un aviso de desactualizada.”
- **Pie (1:21.3–1:26.4):** “Lo aprobado no se pisa: el cambio va en una versión nueva.”

### 7 · El HUB, cuando suma

- **Tiempo:** 1:26.7–1:46.7
- **En pantalla:**
  - Título: “HUB · portal de entregables”.
  - Módulos reales: Prototipo · Documentación · Presentación.
  - Al abrir Prototipo: “Propuesta v2 · nueva” y “Versión aprobada · para comparar”; se abre la pantalla “Crear reclamo” y se vuelve al HUB; después se abre Documentación (“Requisitos del cambio”).
  - Nota lateral: “¿Un único entregable? Un informe va directo, sin HUB.”
  - Etiqueta en `localhost`; pill “Paquete para desarrollo · sólo en el handoff”.
- **Movimiento:** los bloques del proyecto se transforman en el HUB; el cursor abre, recorre y vuelve.
- **Locución:** “El HUB es un portal de entregables: se arma cuando reúne varios materiales o cuando lo pedimos. El cliente abre la propuesta nueva, la compara con la aprobada y vuelve al HUB. Un único informe se entregaría directo, y el paquete para desarrollo se arma recién en el handoff.”
- **Pies:**
  - 1:33.3–1:38.7: “El HUB reúne entregables cuando suma; no es la interfaz del producto.”
  - 1:43.3–1:46.4: “Primero se valida en local; publicar requiere autorización.”

### 8 · La respuesta cierra el ciclo

- **Tiempo:** 1:46.7–2:00
- **En pantalla:**
  - Cambios · Pendientes · Próximo paso (“siguiente escenario: test de usabilidad”).
  - Nuevo pedido y flecha de vuelta a Inspeccionar.
- **Movimiento:** el estado se actualiza; la cámara se aleja.
- **Locución:** “Al cerrar, el modelo explica qué cambió, qué verificó, qué falta y el siguiente paso, como un test con usuarios. Un nuevo pedido reinicia el ciclo, y el estado del proyecto permite continuar sin depender del historial.”
- **Pies:**
  - 1:50.7–1:55.1: “El estado se vuelve a consultar; no cambia la memoria del modelo.”
  - 1:55.7–2:00, destacado: “El modelo trabaja con reglas, contexto y un estado de proyecto que puede actualizar.”

## Comandos

Desde `modules/presentation/`:

```
npm run dev      # Studio en http://localhost:4730 (composición Orquestador)
npm run web      # reproductor web en dist/index.html (se ve desde el Hub)
npm run render   # out/orquestador-ux-0.4.0.mp4
```

Desde la raíz del proyecto:

```
node serve.mjs                       # Hub en http://localhost:4740
node modules/documentation/build.mjs # regenera las vistas de los .md
```
