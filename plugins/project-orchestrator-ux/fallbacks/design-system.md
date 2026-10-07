# Respaldo: sistema de diseño y tokens

Usar cuando no hay una skill compatible para `design-tokens`. Para documentar componentes, complementar con `component-book.md`.

## Inventario

1. Recorrer las fuentes reales (hojas de estilo, variables, componentes, capturas, Figma) sin modificarlas.
2. Extraer tokens con su origen: color, tipografía (familia, tamaños, pesos, interlineado), espaciado, radios, sombras, bordes, breakpoints.
3. Para cada token: nombre propuesto, valor, origen (archivo y línea, o nodo de Figma) y usos.
4. Componentes reales con variantes y estados (normal, hover, foco, seleccionado, deshabilitado, error, vacío, carga).

## Normalización

- Detectar valores duplicados o casi iguales y proponer una escala, marcada como propuesta.
- Verificar contraste en las combinaciones de texto y fondo que se usan.
- Separar claramente lo existente de lo propuesto.

## Entrega

Guardar en `modules/design-system/`: tokens (en el formato que use el proyecto, o JSON/CSS de variables más un documento legible) e inventario de componentes. Indicar la fuente de verdad y la relación con Figma (o que no hay Figma).

## No hacer

Inventar componentes sin uso. Formalizar un sistema completo desde una sola pantalla sin advertirlo. Modificar el código en producción. Crear prototipo o Hub si no se pidieron.
