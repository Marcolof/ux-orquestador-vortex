# Jerarquía de preguntas

## Reglas generales

- Inspeccionar antes de preguntar. Si la respuesta se deduce con seguridad de los archivos, el pedido o `project.yaml`, no preguntar: confirmarla en una línea del resumen.
- Una pregunta por vez. Cada pregunta trae opciones concretas, una recomendada y su consecuencia.
- Si la sesión ofrece un selector de opciones, usarlo; si no, numerar las opciones en texto.
- Mientras se espera la respuesta, avanzar con todo lo que no dependa de ella cuando sea seguro.
- Persistir cada respuesta en `project.yaml` (o en preferencias de la persona, si corresponde) para no repetirla.

## Niveles

| Nivel | Cuándo | Qué se pregunta | Límite |
|---|---|---|---|
| N0 · Deducir | siempre | nada: leer carpeta, `project.yaml`, archivos y pedido | — |
| N1 · Arranque | no existe `.project/project.yaml` | tipo de trabajo → origen → Hub | máximo 3, salteando las deducidas |
| N2 · Escenario | al llegar a la acción que lo requiere | la decisión propia del escenario (ver su ficha) | 1 por acción |
| N3 · Proveedor o herramienta | hay varias skills candidatas, o falta una herramienta necesaria | cuál usar, o si guiar la instalación | 1 vez por capacidad; se persiste |
| N4 · Autorización | antes de un efecto externo o difícil de revertir | instalar, git, publicar, borrar | siempre explícita y separada |
| N5 · Cierre | al validar un hito | seguir, empaquetar entregables o pasar al escenario siguiente | 1 |

## N1 · Arranque de un proyecto nuevo

### 1. ¿Qué tipo de trabajo es?

Va primero porque define qué orígenes y entregas importan. Ofrecer los grupos de `ux-scenarios.md` con los escenarios más probables según el pedido:

- **Construir:** producto nuevo · feature o evolutivo · rediseño UX · restyling · sistema de diseño.
- **Evaluar:** auditoría · investigación · test de usabilidad.
- **Transferir:** handoff a desarrollo.

Si el pedido ya lo dice (“auditá este sitio”), no preguntar.

### 2. ¿De dónde partimos?

Sólo con las opciones que apliquen al escenario y que no se deduzcan de la carpeta:

1. archivos de esta carpeta;
2. un repositorio externo (ver `project-bootstrap.md`);
3. documentos, capturas o material entregado;
4. desde cero, con lo que la persona cuente.

Una carpeta vacía con un pedido claro se interpreta como “desde cero”; no bloquear la acción por esta pregunta.

### 3. ¿Generamos un Hub (portal de entregables)?

Explicar en una línea: el Hub reúne los entregables en una página con tarjetas y navegación de ida y vuelta.

| Escenario | Acción |
|---|---|
| Construir con varios materiales previstos (prototipo + presentación + documentación) | Preguntar, recomendando Sí |
| Construir con un único entregable (restyling, sistema de diseño) | No preguntar: `direct` y avisar en una línea que se puede sumar después |
| Evaluar con un solo entregable (auditoría, plan o síntesis, plan de test) | No preguntar: `direct` y avisar en una línea que se puede sumar después |
| Evaluar con varias entregas | Preguntar, recomendando Sí |
| Handoff | Usar el existente si lo hay; si no, `direct` |

Si el pedido menciona un Hub, portal o dashboard, aplicarlo sin preguntar. Opciones cuando se pregunta: `Sí, generar Hub` · `No por ahora (entregables directos)`. Registrar `delivery.mode`. En todos los casos crear la estructura de `delivery-strategy.md`.

### Prioridad entre preguntas

El Hub es reversible; el contenido no. Si el escenario tiene una pregunta N2 que cambia la propuesta (por ejemplo, qué cuenta como “reclamo” en un producto nuevo), va antes que la del Hub. Si la del Hub queda pendiente, se recomienda al cierre.

## N2 · Preguntas por escenario

Cada ficha en `scenarios/` define su pregunta. Ejemplos:

- restyling o rediseño sobre código existente: ¿propuesta paralela o modificar el original?;
- feature: ¿se especifica con OpenSpec o en Markdown? (sólo si el proyecto no lo define);
- investigación: ¿hay evidencia (entrevistas, datos) o hay que planificar?;
- prototipo: ¿demo para el cliente, material para testing o código para desarrollo?

## N3 · Proveedor o herramienta

- **Ninguna skill candidata:** no preguntar. Usar el procedimiento de respaldo y avisar en una línea, sugiriendo que puede instalar una skill para ese trabajo.
- **Una candidata compatible:** proponerla y confirmar sólo la primera vez.
- **Dos o más que parecen hacer lo mismo:** preguntar cuál usar, explicando en una línea qué hace cada una y en qué se diferencia, más la opción del respaldo. Ofrecer el alcance de la elección: sólo esta vez · este proyecto · siempre.
- **Falta una herramienta:** seguir `tool-setup.md`.

## N5 · Cierre de un hito

Ofrecer, según el estado:

1. seguir trabajando;
2. preparar el paquete de entregables vigentes para compartir;
3. pasar al escenario siguiente sugerido (ver cadenas en `ux-scenarios.md`);
4. si hay un repositorio conectado, subir los cambios (ver `external-policy.md`).
