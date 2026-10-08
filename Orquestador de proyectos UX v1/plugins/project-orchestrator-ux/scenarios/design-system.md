# Escenario: sistema de diseño

## Objetivo

Documentar y formalizar los tokens y componentes reales de un producto para reutilizarlos en pantallas futuras.

## Antes de actuar

- Inventariar lo que existe en código, capturas o Figma: colores, tipografías, espaciados, radios, sombras y componentes con sus variantes y estados.
- Determinar la fuente de verdad (código, Figma o ambos) y su vigencia. Si no hay Figma, decirlo.

## Pregunta N2

¿Dónde debe vivir la fuente de verdad: en el código, en Figma o en ambos? Sólo si no se deduce.

## Capacidades típicas

`design-tokens` · `component-book` · `figma-read` / `figma-sync` (si hay Figma y herramientas).

## Resultado mínimo

- tokens trazables al origen (archivo y línea, o nodo de Figma);
- componentes reales con variantes, estados y reglas de uso;
- contraste verificado en combinaciones de uso;
- lista de inconsistencias encontradas y propuesta de normalización, marcada como propuesta.

## No hacer

- Inventar componentes sin uso para completar el sistema.
- Formalizar un sistema completo a partir de una sola pantalla sin advertirlo.
- Modificar el código en producción.
- Crear prototipo, Hub o paquete de extracción si no se pidieron.

## Validación

Cada token y componente apunta a su origen; las propuestas están separadas de lo existente.

## Siguiente sugerido

Cualquier escenario de construir que use el sistema; `figma-sync` si Figma debe reflejarlo.
