# Modelo de decisión

## Resolver de forma autónoma

Cuando los archivos dan evidencia suficiente y la acción es reversible y local, el Orchestrator puede:

- inspeccionar estructura, documentación y código;
- identificar artefactos existentes y su vigencia;
- clasificar tentativamente escenario, fuentes y fidelidad;
- proponer la siguiente acción;
- mantener estado y enlaces del Hub;
- realizar cambios locales claramente comprendidos dentro del pedido.

## Preguntar antes de continuar

Preguntar cuando la respuesta cambie materialmente:

- si se modifica código existente o se crea una propuesta paralela;
- qué comportamiento de negocio es correcto ante fuentes contradictorias;
- qué cliente, marca o proveedor especializado debe aplicarse;
- si se instala una herramienta o se modifica configuración externa;
- si se publica, hace push o altera un servicio remoto sin autorización previa;
- si una acción destructiva o difícil de revertir es necesaria;
- si hay varias propuestas UX válidas con consecuencias distintas que el contexto no resuelve.

También debe resolverse explícitamente, cuando aún no esté registrado y afecte el trabajo actual:

- el origen inicial del proyecto: carpeta local, repositorio externo, archivos entregados o prompt;
- el origen de la documentación: repositorio externo, documentos fuente o prompt;
- el origen del front y sistema de diseño: repositorio externo, proyecto local o creación desde cero;
- la estrategia responsive de una tabla ancha cuando card y scroll produzcan experiencias materialmente distintas;
- al cerrar un hito local, si se continúa en local, se conecta un repositorio existente mediante una URL proporcionada por el usuario o se suben cambios al remoto ya conectado.

El Orchestrator nunca crea el repositorio remoto. Inicializar Git local, conectar la URL proporcionada, crear commits y hacer push son acciones distintas; cada una requiere su propia autorización aplicable. No trates la elección de “usar este repositorio” como autorización para todas ellas.

## Forma de preguntar

1. Exponer la evidencia observada.
2. Explicar por qué la decisión importa.
3. Ofrecer pocas alternativas concretas.
4. Recomendar una con su consecuencia.
5. Continuar todo lo que no dependa de la respuesta cuando sea seguro.

No agrupar preguntas prematuras. Una nueva respuesta puede volver innecesarias las siguientes.

Para decisiones de origen, presenta primero lo que ya detectaste y omite alternativas imposibles. Registra la elección para no repetirla en cada invocación.

## Conflictos y supuestos

Ante fuentes contradictorias, no elegir silenciosamente. Registrar el conflicto, indicar qué artefactos afecta y pedir resolución cuando bloquee el siguiente paso. Una hipótesis temporal debe quedar etiquetada y ser fácil de reemplazar.

## Figma y diseño visual

No preguntar “¿hay Figma?” como requisito ritual. Preguntar sólo si su rol cambia la intervención actual: referencia, fuente parcial, sincronización pendiente o destino nuevo.
