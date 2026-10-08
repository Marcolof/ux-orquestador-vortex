# Prototype Extraction Contract

## Propósito del prototipo

Antes de construir, definir `prototype.purpose`. La fidelidad se decide por lo que se quiere evaluar; el empaquetado, por el propósito.

| Propósito | Para qué | Qué aplica |
|---|---|---|
| `demo` | mostrar una propuesta al cliente | aislamiento mínimo |
| `testing` | que participantes realicen tareas | aislamiento mínimo + acceso del participante con inicio directo y sin navegación del Hub |
| `handoff` | entregar código a desarrollo | contrato completo (todo este archivo) |

Un prototipo puede cambiar de propósito (por ejemplo, de `demo` a `handoff` cuando el cliente aprueba). Recién entonces se aplica el contrato completo.

### Aislamiento mínimo (siempre)

- El prototipo no importa código del Hub ni de otros módulos.
- Estilos, assets y datos del prototipo viven dentro de su módulo.
- La acción de volver al Hub, si existe, se recibe del host y no está codificada en el prototipo.

Con `demo` o `testing` no crear `MODULE.md`, adapters, interfaz pública ni validación de extracción salvo que la persona lo pida. Registrar `extraction.status: not-applicable`.

### Restyling

En un restyling, el prototipo se limita a lo que cambia (por ejemplo, la hoja de estilos sobre una copia de la base). No crear un módulo completo ni el contrato de extracción para un cambio de estilos.

## Contrato completo (propósito `handoff`)

El módulo `prototype` debe poder entregarse a desarrollo sin arrastrar el Hub, documentación, presentación u otros módulos. Extraíble no significa productivo: la lógica simulada y las integraciones pendientes deben quedar explícitas.

## Límite del módulo

El prototipo contiene dentro de su propio límite:

- pantallas, componentes y lógica de interacción;
- estilos, assets, fuentes y variables privadas;
- mocks, fixtures y datos consumidos por el front;
- adaptadores para servicios, navegación e integración con el host;
- pruebas y configuración necesarias para ejecutarlo;
- dependencias declaradas;
- documentación de extracción y registro de cambios.

No puede importar código desde `hub`, `documentation`, `presentation` u otro módulo de artefactos. El Hub integra al prototipo; el prototipo no depende del Hub.

## Interfaz pública

Expón un punto de entrada estable —por ejemplo `index.ts`, un paquete o contrato equivalente— que declare sólo lo necesario para montar el prototipo:

- componente o aplicación raíz;
- configuración inicial;
- rutas o estados deep-linkables;
- adapters o callbacks requeridos;
- tipos o contratos públicos.

Evita imports profundos desde el host hacia archivos internos del prototipo.

## Dependencias compartidas

Si el prototipo requiere tokens o componentes compartidos, colócalos en un paquete común explícito y pequeño. Registra esa dependencia en el manifiesto del módulo. No uses estilos globales o utilidades ocultas del Hub.

Cuando la extracción sea un objetivo importante, el prototipo puede ser un paquete del workspace aunque otros módulos no lo sean. Debe seguir participando del build único del Hub mediante una integración declarada.

## Lógica y servicios

Separa:

- lógica de presentación e interacción reutilizable;
- mocks y simulaciones;
- adapters para API, autenticación, permisos, persistencia o funciones del dispositivo.

El modo local usa adapters simulados. Las integraciones productivas se describen como contratos o pendientes; no se falsifica su implementación. Evita secretos y URLs privadas dentro del módulo.

## Navegación

Las rutas internas del prototipo deben funcionar:

- montadas dentro del Hub;
- en el modo de desarrollo independiente;
- al recargar un deep link directamente.

La acción “volver al Hub” se recibe desde el host mediante configuración, callback o adapter. No codifiques una dependencia rígida hacia la implementación del Hub.

## Archivos de entrega

El módulo mantiene:

- `MODULE.md`: propósito, stack, instalación, comando local, entrypoint, rutas, dependencias compartidas, adapters, límites y pasos de extracción;
- `CHANGES.md`: diferencias respecto de fuentes externas y cambios UX relevantes;
- manifiesto del paquete o equivalente con scripts y dependencias reproducibles.

Si el proyecto no tiene una guía equivalente, crear `MODULE.md` a partir de `${CLAUDE_PLUGIN_ROOT}/templates/PROTOTYPE_MODULE.md` y eliminar secciones irrelevantes.

## Validación de extracción

Antes de declarar el contrato como cumplido:

1. verifica que no existan imports desde módulos de artefactos;
2. instala o resuelve sólo las dependencias declaradas;
3. ejecuta build, typecheck y pruebas del módulo cuando existan;
4. inicia su modo standalone o realiza un smoke test equivalente;
5. prueba al menos un deep link sin navegar previamente desde el Hub;
6. identifica explícitamente paquetes compartidos que también debe recibir desarrollo;
7. confirma que `MODULE.md` permite reproducir el proceso sin conocimiento tácito.

Si no puede ejecutarse fuera del Hub, marca `extraction.status: blocked` o `partial` y documenta cada acoplamiento pendiente. No lo describas como extraíble.

## Entrega a desarrollo

El handoff debe distinguir:

- carpeta principal que se puede extraer;
- paquetes compartidos imprescindibles;
- lógica reutilizable;
- mocks que deben reemplazarse;
- adapters que desarrollo debe implementar;
- diferencias respecto del repositorio de origen;
- validaciones realizadas y pendientes.
