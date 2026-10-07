# Modelo de módulos y artefactos

Los artefactos son independientes y aparecen cuando aportan valor. Viven en módulos (`modules/<módulo>/`) haya o no Hub.

## Catálogo abierto

- informe de auditoría;
- plan o síntesis de investigación;
- plan de test y materiales del participante;
- prototipo navegable;
- flujo de navegación;
- presentación;
- documentación y especificación funcional;
- sistema de diseño y Component Book;
- handoff técnico;
- versiones y changelog.

No crear todos por defecto.

## Contrato mínimo de un artefacto

Registrar en `project.yaml`:

- `id`, tipo y propósito;
- ruta o URL;
- audiencia: `client`, `participant`, `development` o `internal`;
- proveedor utilizado (skill o respaldo);
- fuentes principales y su versión o fecha;
- `depends_on`: artefactos, pantallas o deep links de los que depende;
- última actualización.

Y tres estados separados, porque no significan lo mismo:

| Campo | Valores | Qué dice |
|---|---|---|
| `status` | `draft`, `review`, `approved`, `stale` | madurez y aprobación del cliente |
| `evidence` | `none`, `assumption`, `observed`, `validated` | qué respalda su contenido |
| `verification` | `untested`, `local-verified`, `public-verified`, `failed` | si se comprobó técnicamente |

Un documento puede estar `approved` y a la vez necesitar actualización porque cambió su fuente.

Cuando proviene de una fuente externa, registrar además origen, referencia importada, ubicación de la copia local y registro de cambios.

## Vigencia y dependencias

Al cambiar un artefacto, pantalla o deep link:

1. Buscar los artefactos que lo tienen en `depends_on` o que lo citan.
2. Para cada dependiente afectado, decidir: actualizarlo ahora (si está dentro del pedido) o marcarlo `stale`.
3. Registrar `stale_reason` (qué cambió, cuándo) y `update_action` (qué hay que hacer).
4. **Señalizarlo en el propio artefacto**, no sólo en el YAML: un aviso visible de “Desactualizado: <motivo>” en la presentación o documento, y los enlaces a destinos que ya no existen desactivados o anotados. Un artefacto `approved` no se modifica en su contenido sin decisión, pero sí recibe el aviso.
5. No invalidar todo el proyecto en bloque: un cambio de estilo puede afectar capturas de una presentación sin alterar los hallazgos de una investigación.

Un acuerdo reemplazado se registra como `superseded` en `knowledge`, con la fecha y la fuente del cambio. Revisar si hipótesis reemplazadas quedaron citadas como requisitos en otros artefactos.

## Módulos

Un módulo agrupa artefactos relacionados del mismo tipo (por ejemplo, `documentation` contiene todos los documentos; `prototype` puede contener wireframe, versión vigente y versiones anteriores). No crear un módulo por documento o versión.

Registrar por módulo: tipo, propósito, ruta, artefacto o versión vigente, hijos reales y su estado, y límite de estilos, assets y dependencias.

Con `delivery.mode: hub`, cada módulo con más de un hijo tiene una landing con regreso al Hub; un módulo con un único hijo puede enlazarse directo desde el Hub sin landing intermedia. Ver `workspace-architecture.md`.

El módulo `prototype` registra además su `purpose` y, si es `handoff`, el estado del Prototype Extraction Contract. `approved` no implica `extractable`.

## Validación mínima por tipo

| Entregable | Verificación mínima |
|---|---|
| Auditoría | hallazgos ubicables y reproducibles, evidencia enlazada, severidad justificada, alcance claro |
| Investigación | procedencia y método visibles, observación separada de inferencia, limitaciones, sin datos personales |
| Plan de test | tareas con criterio de éxito, entorno declarado, acceso del participante separado |
| Prototipo | recorridos y estados acordados, inicio directo, responsive cuando aplica, límites de la simulación |
| Presentación | objetivo y decisión claros, fuentes y pantallas vigentes, enlaces utilizables |
| Hub | acceso principal claro, destinos reales, enlaces directos, teclado, versión vigente identificable |
| Código para desarrollo | dependencias y adapters declarados, ejecución reproducible, extracción verificada |

La validación es proporcional: un informe necesita revisión de contenido y formato, no una batería técnica.
