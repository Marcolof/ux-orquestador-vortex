# Escenario: restyling visual

## Objetivo

Cambiar la apariencia (paleta, tipografía, espaciado, iconografía) dentro de los límites acordados, preservando el comportamiento.

## Antes de actuar

- Inventariar pantallas y **todos sus estados**: normal, hover, foco, seleccionado, deshabilitado, error, vacío, completo/no disponible, carga.
- Identificar dónde vive el estilo (hojas, tokens, variables) y qué archivos de comportamiento no se tocan.
- Registrar la lista de recorridos y estados que deben preservarse.

## Pregunta N2

Sobre código existente: ¿propuesta paralela para comparar (recomendado) o modificar el original?

## Especificación

Criterios visuales (paleta, tipografía, contraste mínimo, escala) y la lista de preservación. No hace falta un ciclo formal de specs funcionales por cada ajuste visual.

## Capacidades típicas

`design-tokens` · `prototype` (propósito `demo`, alcance mínimo: sólo lo que cambia) · `presentation` o comparador antes/después.

## Resultado mínimo

- inventario de pantallas y estados;
- nueva propuesta visual aplicada;
- comparación antes/después por pantalla y estado;
- confirmación de que el comportamiento no cambió (archivos de lógica intactos, recorridos verificados).

## Alcance

Si aparece una necesidad funcional (un texto engañoso, un dato oculto, un consentimiento premarcado), registrarla como alcance adicional propuesto y no incluirla en el restyling sin decisión explícita.

## No hacer

- Crear por defecto un Hub, un módulo de prototipo completo o un paquete de extracción para un cambio que es esencialmente de estilos. La entrega es `direct` salvo que la persona pida Hub.
- Abrir otros módulos (por ejemplo, sistema de diseño) que no se pidieron; ofrecerlos al cierre.
- Cambiar textos funcionales, flujos o validaciones.

## Validación

Todos los estados del inventario se ven con la nueva propuesta; contraste legible; comportamiento idéntico.

## Siguiente sugerido

`handoff` o `design-system` si los tokens van a reutilizarse.
