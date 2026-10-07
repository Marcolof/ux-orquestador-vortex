# Respaldo: prototipo

Usar cuando no hay una skill compatible para crear o actualizar el prototipo.

## Antes de construir

- definir `prototype.purpose` (`demo`, `testing` o `handoff`) según `references/prototype-extraction-contract.md`;
- resolver la estrategia de intervención sobre código existente (propuesta paralela o modificar el original);
- resolver el origen del front: repositorio externo, proyecto local o desde cero (`references/frontend-strategy.md`);
- identificar flujo principal, usuarios, decisiones abiertas y fidelidad útil;
- reutilizar stack, tokens y componentes existentes, desde una copia local si provienen de otra fuente;
- distinguir datos simulados de datos reales.

## Resultado mínimo (todos los propósitos)

- experiencia navegable, no una colección de capturas;
- camino principal completo y los estados necesarios para evaluarlo;
- contenido suficiente para entender jerarquía y acciones;
- datos y configuración que consume la experiencia dentro del propio módulo;
- supuestos visibles en documentación, no ocultos como reglas confirmadas;
- aislamiento mínimo: sin imports del Hub ni de otros módulos; estilos y assets propios;
- deep links estables a pantallas y estados relevantes.

## Según el propósito

- `demo`: lo anterior alcanza. Con Hub, acceso de ida y vuelta.
- `testing`: además, un acceso del participante que abre directo en el punto de inicio, sin navegación del Hub ni contenido que revele la solución.
- `handoff`: además, el contrato completo de extracción: interfaz pública, dependencias declaradas, adapters separados, `MODULE.md` y validación de extracción.

En un greenfield sin stack, preferir una implementación sencilla y compartible. No añadir framework si no aporta valor. En un producto existente, no copiar ni modificar código productivo hasta resolver la estrategia de intervención. Mantener `CHANGES.md` cuando se adapte una fuente externa.

## Validación

Recorrido principal, controles interactivos, errores obvios, responsive desde wireframe, aislamiento de estilos y recarga directa de deep links. Con Hub, regreso al Hub. Con `handoff`, validación de extracción; si falla, registrar acoplamientos y no presentar el módulo como autónomo.
