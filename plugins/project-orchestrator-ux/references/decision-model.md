# Modelo de decisión

Cuándo y cómo preguntar está en `question-hierarchy.md`. Este archivo define qué puede resolver el Orchestrator solo y qué requiere a la persona.

## Resolver de forma autónoma

Cuando los archivos dan evidencia suficiente y la acción es reversible y local:

- inspeccionar estructura, documentación y código;
- clasificar tentativamente escenario, fuentes, entrega y fidelidad;
- identificar artefactos existentes y su vigencia;
- usar el procedimiento de respaldo cuando no hay ninguna skill candidata;
- mantener estado, enlaces y avisos de vigencia;
- realizar cambios locales claramente comprendidos dentro del pedido.

## Preguntar antes de continuar

Cuando la respuesta cambie materialmente el resultado:

- modificar código existente o crear una propuesta paralela;
- qué comportamiento de negocio es correcto ante fuentes contradictorias;
- qué cliente, marca o proveedor aplicar cuando hay varias opciones;
- instalar una herramienta o modificar configuración externa;
- una acción destructiva o difícil de revertir;
- varias propuestas UX válidas con consecuencias distintas que el contexto no resuelve;
- incorporar al alcance una necesidad funcional detectada en un restyling o una auditoría.

Las decisiones de arranque (tipo de trabajo, origen, Hub) siguen el nivel N1 de `question-hierarchy.md`. Git y publicación siguen `external-policy.md`.

## Forma de preguntar

1. Exponer la evidencia observada.
2. Explicar por qué la decisión importa.
3. Ofrecer pocas alternativas concretas.
4. Recomendar una con su consecuencia.
5. Continuar lo que no dependa de la respuesta cuando sea seguro.

Una recomendación no puede incluir de paso una decisión distinta (por ejemplo, “propuesta paralela” no incluye mover los archivos del usuario ni crear un Hub). Cada decisión se presenta por separado.

## Conflictos y supuestos

Ante fuentes contradictorias, no elegir en silencio. Registrar el conflicto, indicar qué artefactos afecta y pedir resolución cuando bloquee el siguiente paso. Una hipótesis temporal queda etiquetada y es fácil de reemplazar.

## Figma y diseño visual

No preguntar “¿hay Figma?” como requisito ritual. Preguntar sólo si su rol cambia la intervención actual: referencia, fuente parcial, sincronización pendiente o destino nuevo.
