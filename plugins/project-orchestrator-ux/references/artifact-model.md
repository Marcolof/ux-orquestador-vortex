# Modelo de módulos y artefactos

Los artefactos son independientes y aparecen cuando aportan valor. El Hub los reúne dentro de módulos jerárquicos y es la home de la experiencia.

## Catálogo abierto

- prototipo navegable;
- flujo de navegación;
- presentación;
- documentación;
- Component Book;
- sistema de diseño;
- investigación y testing;
- requisitos y trazabilidad;
- QA y validación;
- handoff técnico;
- versiones y changelog.

No crear todos por defecto.

## Contrato mínimo de un artefacto

Registrar:

- tipo y propósito;
- ruta o URL;
- estado: `draft`, `review`, `approved` o `stale`;
- proveedor utilizado;
- fuentes principales;
- última actualización;
- dependencias que pueden volverlo obsoleto.

Cuando proviene de una fuente externa, registrar además origen, referencia importada, ubicación de la copia local y registro de cambios.

## Contrato mínimo de un módulo

Un módulo es una entidad madre que agrupa artefactos hijos relacionados. Registrar:

- tipo, propósito y ruta de la landing;
- artefacto o versión vigente;
- lista de hijos reales y sus estados;
- límite de estilos, assets y dependencias;
- enlaces al Hub y rutas profundas disponibles.

Ejemplos: el módulo `documentation` contiene todos los documentos funcionales; el módulo `prototype` puede contener wireframe, versión vigente, versión anterior y escenarios. No crear un módulo distinto para cada documento o versión.

El módulo `prototype` registra además el estado del Prototype Extraction Contract, su entrypoint, modo standalone y paquetes compartidos imprescindibles. `approved` no implica `extractable`: ambos estados se validan por separado.

## Hub dinámico

- La portada puede existir desde la primera iteración.
- La portada es la home de la única URL del proyecto.
- Mostrar sólo tarjetas de módulos con una landing real y navegable.
- Desde la landing del módulo se navega a sus artefactos hijos y de regreso al Hub.
- Mantener numeración estable cuando sea útil, sin forzar huecos visibles.
- Indicar `draft`, `review` o `approved` sólo si ayuda al lector.
- Actualizar navegación y enlaces después de mover o retirar un módulo.
- Verificar navegación y recarga directa de deep links desde localhost y, cuando exista, desde la URL pública.
- No enlazar una URL pública con localhost, `file://` ni rutas absolutas locales.

## Madurez independiente

Un prototipo de alta fidelidad puede coexistir con documentación parcial. Una presentación aprobada puede quedar `stale` después de cambiar el flujo. Al modificar un artefacto, revisar cuáles dependen de él y actualizar o marcar su vigencia.

## URL pública

La URL es una condición de entrega sólo cuando el usuario lo solicita o el proyecto ya define publicación continua. Reutilizar siempre el proyecto y la URL existentes; no crear otro repositorio ni proyecto de Vercel. Distinguir `deployed` de `verified`: un comando exitoso no prueba que la experiencia pública, sus módulos y deep links funcionen.
