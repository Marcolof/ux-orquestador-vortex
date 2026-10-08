# Arquitectura con Hub: módulos, build y URL

Aplica cuando `delivery.mode: hub` o cuando hay un front web navegable. Con `delivery.mode: direct` y entregables documentales, no hace falta home, landings, navegación de regreso ni build web. La estructura de carpetas base está en `delivery-strategy.md`.

## Una fuente editable por información

- Los documentos para lectura o descarga humana viven en el módulo de documentación.
- Los archivos consumidos por el front (JSON de mocks, fixtures, configuración de pantallas) viven en el módulo del prototipo.
- No mantener la misma información editable en ambos lugares. Si el build genera una vista desde Markdown, identificar la fuente canónica y tratar lo generado como derivado.

## Hub y jerarquía de módulos

El Hub es la home de los entregables y administra módulos. Un módulo es una entidad madre con artefactos o versiones hijas.

Ejemplos:

- `Auditoría` → informe vigente y evidencias;
- `Documentación` → índice de documentos;
- `Prototipo` → versión vigente, wireframe, versiones anteriores o escenarios;
- `Presentación` → deck vigente y versiones;
- `Testing` → plan, materiales y resultados (el acceso del participante va aparte, ver `delivery-strategy.md`).

La tarjeta del Hub abre la landing del módulo si tiene varios hijos, o el artefacto directamente si tiene uno solo. No crear tarjetas sin destino real.

El Hub destaca qué debería revisar el cliente primero, qué decisión se espera y la versión vigente con su fecha.

## Ubicación del Hub

- Proyecto nuevo sin archivos del usuario en la raíz: el Hub ocupa la home (`/`).
- Raíz con archivos del usuario (sitio, app, código): no moverlos. Ubicar el Hub en `hub/` o en la ruta que el stack permita sin desplazarlos, y registrarla en `architecture.hub_route`.

## Un build y rutas internas

- Priorizar una única raíz local, un solo sistema de build y una salida desplegable. Respetar una arquitectura existente equivalente.
- Cada módulo y artefacto navegable usa una ruta interna estable.
- Desde cada módulo hay una acción visible para volver al Hub.
- Usar rutas relativas o el router del proyecto para que la navegación funcione igual al desplegar.
- Verificar las rutas directamente, incluida la recarga de deep links.
- No convertir cada módulo en paquete independiente. El prototipo puede serlo cuando su propósito es `handoff`.

## Aislamiento por módulo

Cada módulo mantiene sus estilos, variables, assets, dependencias y scripts. Usar el mecanismo del stack (CSS Modules, estilos scoped, prefijos o equivalente). No agregar reglas globales para una necesidad local. Promover tokens o componentes a una capa compartida sólo con reutilización confirmada y decisión explícita.

## Git y publicación

Ver `external-policy.md`.
