# Fallback: prototipo

Usar cuando no hay una skill compatible para crear o actualizar el prototipo.

Antes de construir o entregar, leer y aplicar `${CLAUDE_PLUGIN_ROOT}/references/prototype-extraction-contract.md`.

## Antes de construir

- resolver la estrategia de intervención;
- resolver el origen del front: repositorio externo, proyecto local o creación desde cero;
- identificar flujo principal, usuarios, decisiones abiertas y fidelidad útil;
- reutilizar stack, tokens y componentes existentes cuando corresponda, siempre desde una copia local de trabajo si provienen de otra fuente;
- distinguir datos simulados de datos reales.

## Resultado mínimo

- experiencia navegable, no una colección de capturas;
- camino principal completo y estados necesarios para evaluarlo;
- contenido suficiente para entender jerarquía y acciones;
- JSON, fixtures y configuración consumidos por la experiencia dentro del propio módulo;
- supuestos visibles en documentación, no ocultos como reglas confirmadas;
- landing del módulo con acceso a versión vigente, wireframe o versiones anteriores reales;
- deep links estables a pantallas y microinteracciones relevantes;
- acceso de ida y vuelta con el Hub bajo la misma URL.
- punto de entrada público, dependencias declaradas y adapters separados;
- `MODULE.md` con ejecución y extracción, y `CHANGES.md` cuando corresponda.

En un greenfield sin stack, preferir una implementación sencilla y compartible dentro del build único. No añadir framework si no aporta valor. En un producto existente, no copiar ni modificar código productivo hasta resolver si será referencia, reutilización o propuesta paralela. Mantener `CHANGES.md` cuando se adapte una fuente externa.

Validar el recorrido principal, controles interactivos, errores obvios, responsive desde wireframe, aislamiento de estilos, recarga directa de deep links y enlaces de regreso al Hub. Ejecutar además la validación de extracción; si falla, registrar acoplamientos y no presentar el módulo como autónomo.
